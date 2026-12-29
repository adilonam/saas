# Cursor Rules

## Package Manager
- Use **pnpm** (`pnpm install`, `pnpm dev`, `pnpm exec …`). Do not use npm or yarn.

## Technology Stack Versions
- Tailwind CSS v4 is required (follow respective latest conventions).
- shadcn/ui v3 is required (follow respective latest conventions).
- Next.js v16 (React 19) is required (follow respective latest conventions).
- NextAuth.js v4 is required (follow respective latest conventions).
- Prisma v7 is required (follow respective latest conventions).
- Use English.
- Use Heroicons for icons.
- Add new pages to the search component and sitemap.
- Use good architecture, components, and functions.
- for any new page it must have submit btn and have conditions of auth user and subscription like generate-pdf
- add new page to home / if new category create new category on home also add it in components/Search.tsx
- you can use tools for FAST_API_URL are located on ./doc-fast-api.md
- you can use ai with openai
- use always for new tools single-segment URL dont use slug 
- dont create new type if they are a modal import them from prisma client

## Colour palette & design principles
Tokens live in `styles/globals.css` (Tailwind v4 `@theme inline`, shadcn neutral base). Prefer semantic tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border`, `text-primary`) on blog and marketing surfaces. Tool pages use one accent colour (for example cyan, sky, indigo, rose, violet, or emerald) for the icon tile and link underlines.

Light:
- Background / card: white (`oklch(1 0 0)`)
- Foreground: near-black (`oklch(0.145 0 0)`); primary: `oklch(0.205 0 0)`
- Muted text: mid gray (`oklch(0.556 0 0)`)
- Border / input: light gray (`oklch(0.922 0 0)`)
- Dashboard: `--background-light: #f8fafc`, `--background-dark: #0a0f1a`, `--sidebar-dark: #111827`, `--dashboard-primary: #135bec`
- Homepage links: `text-blue-600` (dark: `text-blue-400`)
- Tool cards and related-guide boxes: slate borders on `bg-slate-50` (dark: `slate-900/40`)

Dark mode inverts these tokens via `.dark`. Keep SEO content in plain text links and simple bordered cards that match the surrounding page.
