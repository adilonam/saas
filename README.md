# Free Next JS Starter Template

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?demo-description=A%20minimal%20Next.js%20template%20for%20building%20SaaS%20websites%20with%20only%20the%20essential%20dependencies.&demo-image=%2F%2Fimages.ctfassets.net%2Fe5382hct74si%2F7guUYce8M9UWWL2id1Out%2F432b98af389e3b9605804849a726a258%2Fsaas.png&demo-title=Minimal%20Next.js%20SaaS%20Website%20Starter&demo-url=https%3A%2F%2Fnextjs-saas-starter-template.vercel.app%2F&from=templates&project-name=Minimal%20Next.js%20SaaS%20Website%20Starter&repository-name=next-js-saas-website-starter&repository-url=https%3A%2F%2Fgithub.com%2Ftalhatahir%2Fnextjs-saas-starter-template&skippable-integrations=1)

This is a starter template for a SaaS application built with Next.js. It uses the minimum amount of dependencies and tools to get you started.
Tailwind CSS is used for styling, and Next Themes is used for dark mode. React Icons is used for icons.

<img width="1525" alt="image" src="https://github.com/user-attachments/assets/68db6585-3807-49c0-89fc-7a298c2abb02">

### How to use

1. Clone the repository
2. Install dependencies `pnpm install`
3. Run the development server `pnpm dev`

### Features

- Next.js 14 with app router
- Prebuilt components for a quick start
- Tailwind CSS
- Next Themes for dark mode
- React Icons

### Screenshot API (`/api/screenshot`)

Server-to-server website screenshots (used by LinkToPrompt). Node runtime with `puppeteer-core` + `@sparticuz/chromium` on Vercel (`maxDuration` 60s). Locally it uses system Chrome (`LOCAL_CHROME_PATH` or `/usr/bin/google-chrome`).

**Env vars** (see `.env.example`):

- `SCREENSHOT_API_KEY` — required; send as `x-api-key` header
- `SCREENSHOT_ALLOWED_ORIGINS` — optional comma-separated CORS allowlist
- `LOCAL_CHROME_PATH` — optional Chrome/Chromium binary for local development

**Request body / query params:** `url` (required), `width` (320–1920, default 1280), `height` (320–1600, default 800), `fullPage` (bool; capped ~6000px), `format` (`jpeg`|`png`|`webp`), `quality` (1–100, jpeg/webp).

**Example:**

```bash
curl -X POST "https://www.eprod.io/api/screenshot" \
  -H "Content-Type: application/json" \
  -H "x-api-key: $SCREENSHOT_API_KEY" \
  -d '{"url":"https://example.com","width":1280,"height":800,"format":"jpeg","quality":80}' \
  --output shot.jpg
```

Also supports `GET /api/screenshot?url=https://example.com`. Success returns image bytes with `Cache-Control: public, max-age=3600`. Errors are JSON `{ "error": "..." }` (400 / 401 / 422 / 429 / 503 / 504).

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/talhatahir)
