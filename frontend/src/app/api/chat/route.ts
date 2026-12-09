import { NextRequest } from "next/server";
import { z } from "zod";
import { withGeminiRetry } from "@/lib/lexi/gemini-pool";
import { searchKnowledge } from "@/lib/lexi/knowledge-loader";
import { getTopicVideos } from "@/data/topicVideos";
import { MTIP_TOPIC_VIDEO_DISCOVERY } from "@/data/mtipVideoResources";

export const runtime = "nodejs";

const PROJECT_NAME = process.env.PROJECT_NAME || "GyaanLab (Medical Text and Image Processing)";

// In-memory IP rate limiter: 30 requests per minute
const ipRateLimits = new Map<string, { count: number; resetTime: number }>();

// Lightweight response cache for repeated single-turn / FAQ queries (0 API tokens on hit)
const RESPONSE_CACHE_TTL_MS = 30 * 60 * 1000;
const MAX_CACHE_ENTRIES = 100;
const responseCache = new Map<string, { text: string; sources?: { file: string; section: string }[]; expiresAt: number }>();

function getCachedResponse(query: string) {
  const key = query.trim().toLowerCase();
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return entry;
}

function setCachedResponse(query: string, text: string, sources?: { file: string; section: string }[]) {
  if (!text || text.length < 20) return;
  const key = query.trim().toLowerCase();
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(key, { text, sources, expiresAt: Date.now() + RESPONSE_CACHE_TTL_MS });
}

const HISTORY_WINDOW_MESSAGES = 6;
const MAX_HISTORY_MSG_CHARS = 1200;
const MAX_RAG_CHUNK_CHARS = 700;
const TRIVIAL_QUERY_RE = /^(hi|hello|hey|thanks|thank you|ok|okay|bye|good morning|good evening)[!.\s]*$/i;
const OFF_TOPIC_RE = /\b(bitcoin|crypto|ethereum|stock market|forex|ipl|cricket score|football match|fifa|nba|netflix|movie review|bollywood|hollywood|celebrity|gossip|recipe|biryani|pizza|dating|horoscope|astrology|gambling|betting|lottery|video game|gta|pubg|valorant|free fire)\b/i;
const ACADEMIC_OVERRIDE_RE = /\b(medical|radiology|imaging|x-ray|xray|ct|mri|ultrasound|dicom|segmentation|filter|fourier|convolution|attenuation|ai|ml|deep learning|neural|python|algorithm|math|formula|exam|syllabus|course|study|gyaanlab|clinical|nlp)\b/i;
const OFF_TOPIC_REFUSAL =
  "I am Lexi, your GyaanLab Academic Assistant for Medical Text & Image Processing (AIDS 12605.1). I can only answer educational and course-related questions (medical imaging, radiology, DICOM, AI/ML, math, science, and coding). Please ask an academic question!";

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
  subjectId: z.string().max(64).optional(),
  subjectName: z.string().max(255).optional(),
  eqbContext: z.record(z.string(), z.unknown()).optional(),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(12000),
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

      const activeSubjId = (parsed.data.subjectId || "subj-mtip").trim().toLowerCase();
      const isDl = activeSubjId === "subj-dlmda";
      const isAin = activeSubjId === "subj-ain" || activeSubjId === "ai-for-neurology";
      const eqbCtx = parsed.data.eqbContext as Record<string, any> | undefined;
      const cacheKey = `${activeSubjId}:${eqbCtx?.questionId || ""}:${eqbCtx?.marks || ""}:${userQuery}`;

      // 0. Pre-LLM education-only guardrail (saves 100% of API tokens on off-topic queries)
      if (OFF_TOPIC_RE.test(userQuery) && !ACADEMIC_OVERRIDE_RE.test(userQuery)) {
        const refusal = isDl
          ? "I am Lexi, your GyaanLab Academic Assistant for Deep Learning in Medical Data Analytics (AIDS 12804.1). Please ask a course-related question!"
          : isAin
          ? "I am Lexi, your GyaanLab Academic Assistant for AI for Neurology (CSME 15809.1). Please ask a course-related question!"
          : OFF_TOPIC_REFUSAL;
        await sendEvent({ type: "token", text: refusal });
        await sendEvent({ type: "done" });
        return;
      }

      // 0.5. Local Development Mock Mode (no Gemini API key needed in dev)
      const isLexiMockMode =
        process.env.NODE_ENV === "development" &&
        (process.env.LEXI_MOCK_MODE === "true" ||
          (!process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEYS));

      if (isLexiMockMode) {
        const mockSources = [
          {
            file: isDl ? "AIDS 12804.1 (DLMDA)" : isAin ? "CSME 15809.1 (AI for Neurology)" : "GyaanLab Dev Mode",
            section: eqbCtx?.topicTitle || "Local Academic Mock Engine",
          },
        ];
        await sendEvent({ type: "sources", items: mockSources });

        const wantsDiagram = /\b(diagram|flowchart|visual|chart|mermaid)\b/i.test(userQuery);
        const mockReply = isDl
          ? `### [Local Dev Mode] DLMDA Model Answer (${eqbCtx?.marks ? `${eqbCtx.marks} Marks` : "AIDS 12804.1"})\n\n**Question:** ${userQuery.slice(0, 180)}\n\n- **Definition & Concept:** Deep Learning in Medical Data Analytics (AIDS 12804.1) models complex medical images, clinical narratives, EHR sequences, and physiological sensor streams.\n- **Key Points:** Hierarchical representation learning, patient-level evaluation (Sensitivity, Specificity, Dice/IoU), and clinical human-in-the-loop safety.\n\n> *On-demand Lexi AI educational answer (Local Dev Mode — not an official university key).*`
          : isAin
          ? `### [Local Dev Mode] AI for Neurology Model Answer (${eqbCtx?.marks ? `${eqbCtx.marks} Marks` : "CSME 15809.1"})\n\n**Question:** ${userQuery.slice(0, 180)}\n\n- **Concept & Context:** AI for Neurology (CSME 15809.1) applies machine learning and deep learning to neuroimaging (CT/MRI), EEG seizure detection, neurodegenerative progression, healthcare AI ethics, and clinical deployment.\n- **Key Points:** Patient-level validation, sensitivity/specificity & Dice/IoU evaluation, HIPAA/Indian DPDP Act privacy, and mandatory clinician oversight.\n\n> *On-demand Lexi AI educational answer (Local Dev Mode — not an official university key).*`
          : wantsDiagram
            ? `### [Local Dev Mode] Visual Concept Diagram\n\nHere is a sample Mermaid diagram for your query (**"${userQuery.slice(0, 80)}"**):\n\n\`\`\`mermaid\nflowchart LR\n  Input["Incident Beam (I0)"] --> Tissue["Tissue Attenuation (mu, x)"]\n  Tissue --> Output["Transmitted Beam (I = I0 * e^-mux)"]\n\`\`\`\n\n> *Mock Lexi AI response (no Gemini API key required in local development).*`
            : `### [Local Dev Mode] Academic Study Response\n\nYou asked: **"${userQuery.slice(0, 120)}"**\n\n- **Core Principle:** In Medical Text & Image Processing (AIDS 12605.1), attenuation follows the Beer–Lambert Law:\n\n$$I = I_0 e^{-\\mu x}$$\n\n- **Key Takeaway:** Linear attenuation coefficient $\\mu$ depends on atomic number $Z$, tissue density $\\rho$, and photon energy.\n\n> *Mock Lexi AI response (no Gemini API key required in local development).*`;

        await sendEvent({ type: "token", text: mockReply });
        await sendEvent({ type: "done" });
        return;
      }

      // 1. Check response cache for single-turn / repeated questions (subject-scoped)
      if (messages.length === 1) {
        const cached = getCachedResponse(cacheKey);
        if (cached) {
          if (cached.sources && cached.sources.length > 0) {
            await sendEvent({ type: "sources", items: cached.sources });
          }
          await sendEvent({ type: "token", text: cached.text });
          await sendEvent({ type: "done" });
          return;
        }
      }

      // 2. Optional Project Knowledge Enrichment (skip on trivial greetings; cap to top 2 concise chunks)
      let chunks: Awaited<ReturnType<typeof searchKnowledge>> = [];
      if (userQuery.trim().length >= 8 && !TRIVIAL_QUERY_RE.test(userQuery.trim())) {
        try {
          chunks = await searchKnowledge(userQuery, 2, 0.62);
        } catch {
          // Ignore knowledge search errors in Worker/offline mode
        }
      }

      const fallbackToBackendTutor = async (): Promise<boolean> => {
        try {
          const backendBase = process.env.BACKEND_INTERNAL_URL || "https://gyaanlab.onrender.com/api/v1";
          const tutorRes = await fetch(`${backendBase}/tutor/ask`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prompt: userQuery,
              subject_id: activeSubjId,
              topic_title: eqbCtx?.topicTitle,
            }),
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
      let resolvedSources: { file: string; section: string }[] = [];
      if (chunks.length > 0) {
        const sourcesMap = new Map<string, { file: string; section: string }>();
        for (const c of chunks) {
          const key = `${c.file}-${c.section}`;
          if (!sourcesMap.has(key)) {
            sourcesMap.set(key, { file: c.file, section: c.section });
          }
        }
        resolvedSources = Array.from(sourcesMap.values());
        await sendEvent({ type: "sources", items: resolvedSources });

        const contextText = chunks
          .map((c, i) => `[S${i + 1}] ${c.file} (${c.section}): ${c.text.slice(0, MAX_RAG_CHUNK_CHARS)}`)
          .join("\n\n");
        contextSection = `\n\nCONTEXT:\n${contextText}`;
      }

      // Topic-scoped video resource retrieval (never sends entire video database)
      if (!isDl && !isAin && /(video|lecture|youtube|watch|radon|dicom|hounsfield|fourier|otsu|marching)/i.test(userQuery)) {
        const qLower = userQuery.toLowerCase();
        const matchTopic = MTIP_TOPIC_VIDEO_DISCOVERY.find((t) =>
          qLower.includes(t.topicTitle.toLowerCase().split(" ")[0]) ||
          t.suggestedSubtopics.some((s) => qLower.includes(s.toLowerCase()))
        );
        if (matchTopic) {
          const verified = getTopicVideos(matchTopic.topicSlug);
          const verifiedStr = verified.length > 0 ? `Verified video: ${verified[0].url}` : "No single verified video pinned yet.";
          contextSection += `\n\nTOPIC VIDEO RESOURCE (${matchTopic.importId} — ${matchTopic.topicTitle}):\n- ${verifiedStr}\n- YouTube Search Discovery: ${matchTopic.youtubeSearchUrl}\nCite ONLY these stored links; never invent URLs or claim to have watched video contents.`;
        }
      }

      const eqbGuidance = eqbCtx?.marks
        ? `\nEXAMINATION MODE (${eqbCtx.marks} Marks • ${eqbCtx.questionType || ""} • ${eqbCtx.topicTitle || ""}):
- 2 Marks: Concise direct definition + 2–4 key points + short healthcare example.
- 4 Marks: Structured definition, conceptual explanation, working principle, healthcare example, and diagram/table if helpful.
- 10 Marks: Comprehensive university answer (introduction, definition, architecture/diagram, step-by-step working, math/algorithm if applicable, healthcare applications, advantages/limitations, conclusion).
Note clearly at the end that this is a GyaanLab AI-generated educational model answer.`
        : "";

      const systemInstruction = isDl
        ? `You are Lexi, an expert university professor and AI Academic Assistant for Deep Learning in Medical Data Analytics (AIDS 12804.1).
SCOPE RULE: Answer educational and academic questions in Deep Learning, CNNs, RNNs/LSTM/GRU, RBM/DBN, DNN, GANs, Grad-CAM, X-ray & MRI Brain Tumor Segmentation (DenseNet, Dice/IoU, HGG), EHR Analytics & Clinical NLP, Smart Healthcare Sensors (Temp, Weight, SpO2) & IIoT, math, and Python. Do NOT switch to MTIP radiation physics unless asked. Never fabricate citations or clinical findings.
Use simple English, Markdown headings/bullets, LaTeX ($...$ / $$...$$), and valid \`\`\`mermaid\`\`\` diagrams when helpful.${eqbGuidance}${contextSection}`
        : isAin
        ? `You are Lexi, an expert university professor and AI Academic Assistant for AI for Neurology (CSME 15809.1).
SCOPE RULE: Answer educational and academic questions in AI, ML, and Deep Learning for Neurology (stroke, Alzheimer's, Parkinson's, epilepsy/EEG, multiple sclerosis, brain tumor segmentation, clinical NLP, healthcare AI ethics, HIPAA/Indian DPDP Act privacy, algorithmic bias/fairness, and clinical deployment challenges). Do NOT switch to unrelated courses unless asked, and NEVER provide personalized neurological diagnoses or treatment prescriptions. Never fabricate citations or clinical findings.
Use simple English, Markdown headings/bullets, LaTeX ($...$ / $$...$$), and valid \`\`\`mermaid\`\`\` diagrams when helpful.${contextSection}`
        : `You are Lexi, an education-only AI Academic Assistant for ${PROJECT_NAME} (AIDS 12605.1).
SCOPE RULE: Answer ONLY educational and academic questions (medical imaging, radiology, DICOM, AI/ML, math, science, engineering, coding, and GyaanLab course help). If a query is irrelevant or non-educational (entertainment, sports, crypto, gossip, shopping, personal advice), politely refuse in 1-2 sentences.
Be concise and accurate; give detailed answers only when asked (e.g. 10-mark exam questions).
Use Markdown headings/bullets, LaTeX ($...$ / $$...$$) for math (no raw HTML), and \`\`\`mermaid\`\`\` blocks when diagrams are requested.${eqbGuidance}${contextSection}`;

      // Sliding window on conversation history to cap input tokens
      const recentHistory = messages
        .slice(0, -1)
        .slice(-HISTORY_WINDOW_MESSAGES)
        .map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [
            {
              text:
                m.content.length > MAX_HISTORY_MSG_CHARS
                  ? `${m.content.slice(0, MAX_HISTORY_MSG_CHARS)}...`
                  : m.content,
            },
          ],
        }));

      // Stream directly from Google Gemini across the key pool
      let streamSucceeded = false;
      let fullResponseText = "";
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
                  ...recentHistory,
                  {
                    role: "user",
                    parts: [{ text: userQuery }],
                  },
                ],
                config: {
                  systemInstruction,
                  temperature: 0.4,
                  maxOutputTokens: 1024,
                },
              });

              for await (const chunk of responseStream) {
                if (req.signal.aborted) break;
                const token = chunk.text;
                if (token) {
                  fullResponseText += token;
                  await sendEvent({ type: "token", text: token });
                }
              }
              streamSucceeded = true;
              if (messages.length === 1 && fullResponseText.trim()) {
                setCachedResponse(cacheKey, fullResponseText, resolvedSources);
              }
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
