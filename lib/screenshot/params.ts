export type ScreenshotFormat = "jpeg" | "png" | "webp";

export type ScreenshotParams = {
  url: string;
  width: number;
  height: number;
  fullPage: boolean;
  format: ScreenshotFormat;
  quality: number;
};

export const DEFAULT_WIDTH = 1280;
export const DEFAULT_HEIGHT = 800;
export const MIN_WIDTH = 320;
export const MAX_WIDTH = 1920;
export const MIN_HEIGHT = 320;
export const MAX_HEIGHT = 1600;
export const MAX_FULL_PAGE_HEIGHT = 6000;
export const DEFAULT_QUALITY = 80;

function parseBool(value: unknown, fallback: boolean): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const v = value.trim().toLowerCase();
    if (v === "true" || v === "1") return true;
    if (v === "false" || v === "0") return false;
  }
  if (typeof value === "number") return value !== 0;
  return fallback;
}

function parseIntInRange(
  value: unknown,
  fallback: number,
  min: number,
  max: number,
  label: string,
): number | { error: string } {
  if (value === undefined || value === null || value === "") return fallback;
  const n = typeof value === "number" ? value : Number(String(value).trim());
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { error: `${label} must be an integer` };
  }
  if (n < min || n > max) {
    return { error: `${label} must be between ${min} and ${max}` };
  }
  return n;
}

export function parseScreenshotParams(
  input: Record<string, unknown>,
): ScreenshotParams | { error: string } {
  const urlRaw = input.url;
  if (typeof urlRaw !== "string" || !urlRaw.trim()) {
    return { error: "url is required" };
  }
  const url = urlRaw.trim();

  const width = parseIntInRange(
    input.width,
    DEFAULT_WIDTH,
    MIN_WIDTH,
    MAX_WIDTH,
    "width",
  );
  if (typeof width === "object") return width;

  const height = parseIntInRange(
    input.height,
    DEFAULT_HEIGHT,
    MIN_HEIGHT,
    MAX_HEIGHT,
    "height",
  );
  if (typeof height === "object") return height;

  const fullPage = parseBool(input.fullPage, false);

  let format: ScreenshotFormat = "jpeg";
  if (input.format !== undefined && input.format !== null && input.format !== "") {
    const f = String(input.format).trim().toLowerCase();
    if (f !== "jpeg" && f !== "jpg" && f !== "png" && f !== "webp") {
      return { error: 'format must be "jpeg", "png", or "webp"' };
    }
    format = f === "jpg" ? "jpeg" : (f as ScreenshotFormat);
  }

  let quality = DEFAULT_QUALITY;
  if (format !== "png") {
    const q = parseIntInRange(input.quality, DEFAULT_QUALITY, 1, 100, "quality");
    if (typeof q === "object") return q;
    quality = q;
  }

  return { url, width, height, fullPage, format, quality };
}

export function contentTypeForFormat(format: ScreenshotFormat): string {
  switch (format) {
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    default:
      return "image/jpeg";
  }
}
