import { NextRequest } from "next/server";

export const runtime = "nodejs";

const DEFAULT_BACKEND_ORIGIN =
  process.env.NODE_ENV === "production"
    ? "https://gyaanlab.onrender.com"
    : "http://127.0.0.1:8000";

const RAW_BACKEND_ORIGIN = (
  process.env.BACKEND_ORIGIN || DEFAULT_BACKEND_ORIGIN
).replace(/\/$/, "");

if (
  process.env.NODE_ENV === "production" &&
  RAW_BACKEND_ORIGIN.startsWith("http://") &&
  !RAW_BACKEND_ORIGIN.startsWith("http://127.0.0.1") &&
  !RAW_BACKEND_ORIGIN.startsWith("http://localhost")
) {
  throw new Error("SECURITY BLOCK: External BACKEND_ORIGIN must use HTTPS/TLS in production.");
}

const BACKEND_ORIGIN = RAW_BACKEND_ORIGIN;

async function proxyToBackend(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  const resolvedParams = await context.params;
  const segments = resolvedParams?.path || [];
  if (segments.some((s) => s === ".." || s.includes("\\") || s.includes(".."))) {
    return new Response(JSON.stringify({ error: "Invalid API path" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }
  const subPath = segments.join("/");
  const search = req.nextUrl.search || "";
  const targetUrl = `${BACKEND_ORIGIN}/api/v1/${subPath}${search}`;

  const forwardHeaders = new Headers();
  const authHeader = req.headers.get("authorization");
  if (authHeader) forwardHeaders.set("authorization", authHeader);

  const contentType = req.headers.get("content-type");
  if (contentType) forwardHeaders.set("content-type", contentType);

  const accept = req.headers.get("accept");
  if (accept) forwardHeaders.set("accept", accept);

  const xff = req.headers.get("x-forwarded-for");
  if (xff) forwardHeaders.set("x-forwarded-for", xff);

  const encryptedPacket = req.headers.get("x-encrypted-packet");
  if (encryptedPacket) forwardHeaders.set("x-encrypted-packet", encryptedPacket);

  let body: BodyInit | undefined = undefined;
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = await req.arrayBuffer();
  }

  try {
    const upstreamRes = await fetch(targetUrl, {
      method: req.method,
      headers: forwardHeaders,
      body,
      redirect: "follow",
    });

    const responseHeaders = new Headers();
    const resContentType = upstreamRes.headers.get("content-type");
    if (resContentType) responseHeaders.set("content-type", resContentType);
    const retryAfter = upstreamRes.headers.get("retry-after");
    if (retryAfter) responseHeaders.set("retry-after", retryAfter);
    responseHeaders.set("cache-control", "no-store");

    return new Response(upstreamRes.body, {
      status: upstreamRes.status,
      statusText: upstreamRes.statusText,
      headers: responseHeaders,
    });
  } catch {
    return new Response(
      JSON.stringify({
        error: "Backend service temporarily unavailable",
      }),
      {
        status: 502,
        headers: { "content-type": "application/json" },
      }
    );
  }
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyToBackend(req, context);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyToBackend(req, context);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyToBackend(req, context);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyToBackend(req, context);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> | { path: string[] } }
) {
  return proxyToBackend(req, context);
}

export async function OPTIONS() {
  return new Response(null, { status: 204 });
}
