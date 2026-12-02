import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { checkScreenshotApiKey, corsHeaders } from "@/lib/screenshot/auth";
import { captureScreenshot, ScreenshotCaptureError } from "@/lib/screenshot/capture";
import {
  contentTypeForFormat,
  parseScreenshotParams,
} from "@/lib/screenshot/params";
import { checkRateLimit, getClientIp } from "@/lib/screenshot/rate-limit";
import { SsrfError } from "@/lib/screenshot/ssrf";

export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

function jsonError(
  error: string,
  status: number,
  extraHeaders?: HeadersInit,
) {
  return NextResponse.json(
    { error },
    { status, headers: extraHeaders },
  );
}

function authorize(request: Request): NextResponse | null {
  const cors = corsHeaders(request);
  const apiKey = request.headers.get("x-api-key");
  const auth = checkScreenshotApiKey(apiKey);
  if (auth.ok === false) {
    return jsonError(auth.error, auth.status, cors);
  }

  const rateKey = apiKey
    ? `key:${createHash("sha256").update(apiKey).digest("hex").slice(0, 16)}`
    : `ip:${getClientIp(request)}`;
  const limit = checkRateLimit(rateKey);
  if (!limit.allowed) {
    return jsonError("Rate limit exceeded", 429, {
      ...cors,
      "Retry-After": String(
        Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000)),
      ),
    });
  }

  return null;
}

async function handleScreenshot(
  request: Request,
  rawParams: Record<string, unknown>,
) {
  const cors = corsHeaders(request);
  const denied = authorize(request);
  if (denied) return denied;

  const parsed = parseScreenshotParams(rawParams);
  if ("error" in parsed) {
    return jsonError(parsed.error, 400, cors);
  }

  try {
    const image = await captureScreenshot(parsed);
    return new NextResponse(Buffer.from(image), {
      status: 200,
      headers: {
        ...cors,
        "Content-Type": contentTypeForFormat(parsed.format),
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (err) {
    if (err instanceof ScreenshotCaptureError) {
      return jsonError(err.message, err.status, cors);
    }
    if (err instanceof SsrfError) {
      return jsonError(err.message, 400, cors);
    }
    console.error("screenshot route error:", err);
    return jsonError("Internal server error", 500, cors);
  }
}

/** OPTIONS — CORS preflight when SCREENSHOT_ALLOWED_ORIGINS is set. */
export async function OPTIONS(request: Request) {
  const cors = corsHeaders(request);
  if (!Object.keys(cors).length) {
    return new NextResponse(null, { status: 204 });
  }
  return new NextResponse(null, { status: 204, headers: cors });
}

/**
 * GET /api/screenshot?url=...&width=1280&height=800&fullPage=false&format=jpeg&quality=80
 * Requires header: x-api-key: $SCREENSHOT_API_KEY
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const raw: Record<string, unknown> = {};
  url.searchParams.forEach((value, key) => {
    raw[key] = value;
  });
  return handleScreenshot(request, raw);
}

/**
 * POST /api/screenshot
 * Body: { url, width?, height?, fullPage?, format?, quality? }
 * Requires header: x-api-key: $SCREENSHOT_API_KEY
 */
export async function POST(request: Request) {
  const cors = corsHeaders(request);
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError(
      'Invalid JSON body. Send { "url": "https://example.com", ... }.',
      400,
      cors,
    );
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonError("Request body must be a JSON object", 400, cors);
  }
  return handleScreenshot(request, body);
}
