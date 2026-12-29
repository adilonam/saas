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
Tokens live in `styles/globals.css` (Tailwind v4 `@theme inline`, shadcn neutral base). Prefer semantic tokens (`bg-background`, `text-foreground`, `text-muted-foreground`, `border`, `text-primary`) on blog/marketing surfaces; tool pages may use a single accent (cyan, sky, indigo, rose, violet, emerald, orange) for icon tiles and link underlines only.

Light (approximate):
- Background / card: white (`oklch(1 0 0)`)
- Foreground / primary: near-black (`oklch(0.145–0.205 0 0)`)
- Muted text: mid gray (`oklch(0.556 0 0)`)
- Border / input: light gray (`oklch(0.922 0 0)`)
- Dashboard extras: `--background-light: #f8fafc`, `--dashboard-primary: #135bec`
- Related-guide boxes: slate border + `bg-slate-50/80` (dark: `slate-900/40`)

Dark mode inverts via `.dark`. Do not introduce purple-on-white gradients, cream+terracotta “AI default” palettes, glow stacks, or emoji-heavy chrome. Keep SEO guide CTAs as plain text links / simple bordered cards consistent with existing tool pages.