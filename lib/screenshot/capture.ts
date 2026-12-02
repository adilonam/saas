import { existsSync } from "node:fs";
import type { Browser, HTTPRequest, Page } from "puppeteer-core";
import {
  MAX_FULL_PAGE_HEIGHT,
  type ScreenshotParams,
} from "@/lib/screenshot/params";
import { assertUrlSafe, SsrfError } from "@/lib/screenshot/ssrf";

const NAV_TIMEOUT_MS = 20_000;
const SETTLE_DELAY_MS = 500;

const REALISTIC_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const LOCAL_CHROME_CANDIDATES = [
  process.env.LOCAL_CHROME_PATH,
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter((p): p is string => Boolean(p));

export class ScreenshotCaptureError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ScreenshotCaptureError";
    this.status = status;
  }
}

function isTimeoutError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { name?: string; message?: string };
  return (
    e.name === "TimeoutError" ||
    (typeof e.message === "string" && /timeout/i.test(e.message))
  );
}

function resolveLocalChromePath(): string | null {
  for (const candidate of LOCAL_CHROME_CANDIDATES) {
    if (existsSync(candidate)) return candidate;
  }
  return null;
}

async function launchBrowser(viewport: {
  width: number;
  height: number;
}): Promise<Browser> {
  const puppeteer = await import("puppeteer-core");
  const isServerless = Boolean(
    process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME,
  );

  if (isServerless) {
    const chromium = (await import("@sparticuz/chromium")).default;
    const args = await puppeteer.default.defaultArgs({
      args: chromium.args,
      headless: "shell",
    });
    return puppeteer.default.launch({
      args,
      defaultViewport: viewport,
      executablePath: await chromium.executablePath(),
      headless: "shell",
    });
  }

  // Local/dev: use a system Chrome/Chromium; set LOCAL_CHROME_PATH if needed.
  const localPath = resolveLocalChromePath();
  if (localPath) {
    return puppeteer.default.launch({
      executablePath: localPath,
      headless: true,
      defaultViewport: viewport,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  }

  // Last resort (may only work on Amazon Linux-compatible hosts).
  const chromium = (await import("@sparticuz/chromium")).default;
  return puppeteer.default.launch({
    args: chromium.args,
    defaultViewport: viewport,
    executablePath: await chromium.executablePath(),
    headless: true,
  });
}

async function attachSsrfGuard(page: Page): Promise<void> {
  await page.setRequestInterception(true);

  page.on("request", (req: HTTPRequest) => {
    void (async () => {
      const url = req.url();
      if (
        url.startsWith("data:") ||
        url.startsWith("blob:") ||
        url.startsWith("about:")
      ) {
        await req.continue();
        return;
      }

      try {
        await assertUrlSafe(url);
        await req.continue();
      } catch {
        await req.abort("blockedbyclient").catch(() => undefined);
      }
    })();
  });
}

async function navigateWithFallback(page: Page, url: string) {
  try {
    return await page.goto(url, {
      waitUntil: "networkidle2",
      timeout: NAV_TIMEOUT_MS,
    });
  } catch (err) {
    if (!isTimeoutError(err)) throw err;
    // Many sites never reach networkidle2; fall back to DOM ready.
    return page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: NAV_TIMEOUT_MS,
    });
  }
}

export async function captureScreenshot(
  params: ScreenshotParams,
): Promise<Uint8Array> {
  const safeUrl = await assertUrlSafe(params.url);

  let browser: Browser | null = null;
  try {
    browser = await launchBrowser({
      width: params.width,
      height: params.height,
    });

    const page = await browser.newPage();
    await page.setUserAgent(REALISTIC_UA);
    await page.setViewport({ width: params.width, height: params.height });
    await attachSsrfGuard(page);

    let response;
    try {
      response = await navigateWithFallback(page, safeUrl.toString());
    } catch (err) {
      if (isTimeoutError(err)) {
        throw new ScreenshotCaptureError("Navigation timed out", 504);
      }
      if (err instanceof SsrfError) {
        throw new ScreenshotCaptureError(err.message, 400);
      }
      throw new ScreenshotCaptureError("Page failed to load", 422);
    }

    if (!response) {
      throw new ScreenshotCaptureError("Page failed to load", 422);
    }

    // Hard failures only; many valid pages return 4xx with useful content.
    if (response.status() >= 500) {
      throw new ScreenshotCaptureError("Page failed to load", 422);
    }

    await new Promise((r) => setTimeout(r, SETTLE_DELAY_MS));

    const screenshotOpts: {
      type: "jpeg" | "png" | "webp";
      quality?: number;
      fullPage?: boolean;
      clip?: { x: number; y: number; width: number; height: number };
      encoding: "binary";
    } = {
      type: params.format,
      encoding: "binary",
    };

    if (params.format !== "png") {
      screenshotOpts.quality = params.quality;
    }

    if (params.fullPage) {
      const minHeight = params.height;
      const scrollHeight = await page.evaluate((fallbackHeight: number) => {
        const el = document.documentElement;
        const body = document.body;
        return Math.max(
          el?.scrollHeight ?? 0,
          body?.scrollHeight ?? 0,
          el?.offsetHeight ?? 0,
          fallbackHeight,
        );
      }, minHeight);
      const clipHeight = Math.min(
        Math.max(scrollHeight, minHeight),
        MAX_FULL_PAGE_HEIGHT,
      );
      screenshotOpts.clip = {
        x: 0,
        y: 0,
        width: params.width,
        height: clipHeight,
      };
      // Ensure layout fits the clip region we will capture.
      await page.setViewport({ width: params.width, height: clipHeight });
    } else {
      screenshotOpts.fullPage = false;
    }

    const buffer = await page.screenshot(screenshotOpts);
    return buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  } catch (err) {
    if (err instanceof ScreenshotCaptureError || err instanceof SsrfError) {
      if (err instanceof SsrfError) {
        throw new ScreenshotCaptureError(err.message, 400);
      }
      throw err;
    }
    if (isTimeoutError(err)) {
      throw new ScreenshotCaptureError("Navigation timed out", 504);
    }
    console.error("screenshot capture error:", err);
    throw new ScreenshotCaptureError("Failed to capture screenshot", 500);
  } finally {
    if (browser) {
      await browser.close().catch(() => undefined);
    }
  }
}
