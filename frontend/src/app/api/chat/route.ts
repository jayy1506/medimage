import { NextRequest } from "next/server";
import { z } from "zod";
import { withGeminiRetry } from "@/lib/lexi/gemini-pool";
import { searchKnowledge } from "@/lib/lexi/knowledge-loader";

export const runtime = "nodejs";

const PROJECT_NAME = process.env.PROJECT_NAME || "GyaanLab (Medical Text and Image Processing)";

// In-memory IP rate limiter: 30 requests per minute
const ipRateLimits = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const limit = 30;

  const record = ipRateLimits.get(ip);
  if (!record || now > record.resetTime) {
    ipRateLimits.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  if (record.count >= limit) {
    return false;
  }

  record.count += 1;
  return true;
}

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      })
    )
    .min(1)
    .max(50),
});

export async function POST(req: NextRequest) {
  // IP Abuse Protection
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
  if (!checkRateLimit(ip)) {
    return new Response(JSON.stringify({ error: "Too many requests. Please slow down." }), {
      status: 429,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Body Validation
  let body: any;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: "Invalid request payload", details: parsed.error.issues }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const messages = parsed.data.messages;
  const lastMessage = messages[messages.length - 1];
  if (lastMessage.role !== "user") {
    return new Response(JSON.stringify({ error: "Last message must be from user" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const userQuery = lastMessage.content;

  // SSE Setup
  const encoder = new TextEncoder();
  const stream = new TransformStream();
  const writer = stream.writable.getWriter();

  const sendEvent = async (event: any) => {
    try {
      await writer.write(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
    } catch {
      // client disconnected
    }
  };

  // Asynchronous streaming worker
  (async () => {
    try {
      if (req.signal.aborted) {
        await writer.close();
        return;
      }

      // Optional Project Knowledge Enrichment (non-blocking — never rejects general questions)
      let chunks: Awaited<ReturnType<typeof searchKnowledge>> = [];
      try {
        chunks = await searchKnowledge(userQuery, 4, 0.55);
      } catch {
        // Ignore knowledge search errors in Worker/offline mode
      }

      const fallbackToBackendTutor = async (): Promise<boolean> => {
        try {
          const backendBase = process.env.BACKEND_INTERNAL_URL || "https://medimage-v4of.onrender.com/api/v1";
          const tutorRes = await fetch(`${backendBase}/tutor/ask`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt: userQuery }),
            signal: req.signal,
          });
          if (tutorRes.ok) {
            const tutorData = await tutorRes.json();
            if (tutorData?.response) {
              if (Array.isArray(tutorData.citations) && tutorData.citations.length > 0) {
                await sendEvent({
                  type: "sources",
                  items: tutorData.citations.map((c: any) => ({
                    file: c.reference_code || "GyaanLab",
                    section: c.topic_title || "AI Tutor",
                  })),
                });
              }
              await sendEvent({ type: "token", text: tutorData.response });
              return true;
            }
          }
        } catch (tutorErr) {
          console.warn("Backend tutor fallback error:", tutorErr);
        }
        return false;
      };

      let contextSection = "";
      if (chunks.length > 0) {
        const sourcesMap = new Map<string, { file: string; section: string }>();
        for (const c of chunks) {
          const key = `${c.file}-${c.section}`;
          if (!sourcesMap.has(key)) {
            sourcesMap.set(key, { file: c.file, section: c.section });
          }
        }
        await sendEvent({ type: "sources", items: Array.from(sourcesMap.values()) });

        const contextText = chunks
          .map((c, i) => `[Source ${i + 1}] (${c.file} - ${c.section}):\n${c.text}`)
          .join("\n\n");
        contextSection = `\n\nRELEVANT PLATFORM CONTEXT (use if helpful):\n${contextText}`;
      }

      const systemInstruction = `You are Lexi, the intelligent AI Assistant for ${PROJECT_NAME}, powered by Google Gemini.

GUIDELINES:
1. Answer ANY question the user asks clearly, accurately, and thoroughly — just like Google Gemini. Cover medical imaging, radiology, DICOM, AI/ML, science, coding, general knowledge, or platform help without refusing valid questions.
2. When explaining mathematical or physics concepts, format equations cleanly with LaTeX ($...$ for inline, $$...$$ for block formulas). Never output raw HTML tags like <span> or <div>.
3. If the user asks for a diagram, flowchart, visual, or illustration, output a clean \`\`\`mermaid\`\`\` code block so it renders as an interactive visual diagram.
4. Use clear Markdown headings, bullet points, and examples where helpful.${contextSection}`;

      // Stream directly from Google Gemini across the 4-key pool
      let streamSucceeded = false;
      try {
        await withGeminiRetry(async (client) => {
          const candidateModels = [
            "gemini-3.5-flash-lite",
            "gemini-3.8-flash",
            "gemini-3.1-flash-lite",
            "gemma-4-31b-it",
          ];

          let lastModelErr: any = null;
          for (const modelName of candidateModels) {
            try {
              const responseStream = await client.models.generateContentStream({
                model: modelName,
                contents: [
                  ...messages.slice(0, -1).map((m) => ({
                    role: m.role === "user" ? "user" : "model",
                    parts: [{ text: m.content }],
                  })),
                  {
                    role: "user",
                    parts: [{ text: userQuery }],
                  },
                ],
                config: {
                  systemInstruction,
                  temperature: 0.5,
                },
              });

              for await (const chunk of responseStream) {
                if (req.signal.aborted) break;
                const token = chunk.text;
                if (token) {
                  await sendEvent({ type: "token", text: token });
                }
              }
              streamSucceeded = true;
              return;
            } catch (mErr: any) {
              lastModelErr = mErr;
            }
          }
          throw lastModelErr || new Error("All Gemini models failed");
        });
      } catch (geminiErr) {
        console.warn("Gemini stream failed, falling back to backend tutor:", geminiErr);
      }

      if (!streamSucceeded) {
        const handled = await fallbackToBackendTutor();
        if (!handled) {
          await sendEvent({
            type: "error",
            message: "Unable to reach Google Gemini right now. Please try again in a moment.",
          });
        }
      }

      await sendEvent({ type: "done" });
    } catch (err: any) {
      console.error("API /api/chat error:", err);
      await sendEvent({
        type: "error",
        message: "An error occurred while generating a response. Please try again.",
      });
      await sendEvent({ type: "done" });
    } finally {
      try {
        await writer.close();
      } catch {
        // already closed
      }
    }
  })();

  return new Response(stream.readable, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
