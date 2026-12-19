import { NextRequest } from "next/server";

import { env } from "@/lib/env";

// Internal API endpoints
// which are allowwed to be fetch from client side
const ALLOWED_INTERNAL = ["internal/frames/feed"];

async function proxyHandler(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path: segments } = await params;
  const path = segments.join("/");

  if (path.startsWith("internal/")) {
    if (!ALLOWED_INTERNAL.includes(path)) {
      return new Response("Not found", { status: 404 });
    }
  }

  const targetUrl = `${env.NEXT_PUBLIC_BACKEND_API_URL}/${path}${request.nextUrl.search}`;

  const headers = new Headers(request.headers);

  // Remove unnecessary headers
  headers.delete("host");
  headers.delete("connection");
  headers.delete("content-length");
  headers.delete("transfer-encoding");

  if (path.startsWith("internal/")) {
    headers.set("X-Internal-Code", env.INTERNAL_API_CODE);
  }

  const hasBody = !["GET", "HEAD"].includes(request.method);

  const response = await fetch(targetUrl, {
    method: request.method,
    headers,
    body: hasBody ? request.body : undefined,
    ...(hasBody && { duplex: "half" }), // Required by Node.js fetch when forwarding a streaming request body
    signal: request.signal,
    cache: "no-store",
  } as RequestInit);

  const responseHeaders = new Headers(response.headers);

  // Remove unnecessary headers
  responseHeaders.delete("content-encoding");
  responseHeaders.delete("content-length");
  responseHeaders.delete("transfer-encoding");
  responseHeaders.delete("connection");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: responseHeaders,
  });
}

export const GET = proxyHandler;
export const POST = proxyHandler;
export const PUT = proxyHandler;
export const PATCH = proxyHandler;
export const DELETE = proxyHandler;
