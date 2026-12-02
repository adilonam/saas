import { timingSafeEqual } from "node:crypto";

/** Constant-time string compare; length mismatch still runs a dummy compare. */
export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}

export type ApiKeyCheck =
  | { ok: true }
  | { ok: false; status: 401 | 503; error: string };

export function checkScreenshotApiKey(headerValue: string | null): ApiKeyCheck {
  const expected = process.env.SCREENSHOT_API_KEY;
  if (!expected) {
    return {
      ok: false,
      status: 503,
      error: "Screenshot API is not configured",
    };
  }
  if (!headerValue || !safeEqual(headerValue, expected)) {
    return { ok: false, status: 401, error: "Unauthorized" };
  }
  return { ok: true };
}

/**
 * Optional CORS allowlist from SCREENSHOT_ALLOWED_ORIGINS (comma-separated).
 * When unset, no CORS headers are added (server-to-server default).
 */
export function corsHeaders(request: Request): HeadersInit {
  const raw = process.env.SCREENSHOT_ALLOWED_ORIGINS?.trim();
  if (!raw) return {};

  const allowed = raw
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  const origin = request.headers.get("origin");
  if (!origin || !allowed.includes(origin)) return {};

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-api-key",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
