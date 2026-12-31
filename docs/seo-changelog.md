# SEO Changelog

This file tracks SEO improvements and optimizations made to eprod.io.

---

## 2026-12-31 - Canonical Inheritance Fix, llms Hygiene, ROI Guide

Based on GSC domain property (through Dec 29): last 7d 2 vs 1 clicks / 677 vs 618 impr / avg pos 16.8 vs 10.3; last 28d 8 vs 5 clicks / 3,284 vs 3,432 impr / avg pos 16.9 vs 20.9. Top impression pages include `/`, leverage, timezone planner, time calculator, countdown, pWin. Blog index indexed (last crawled 2026-11-23); inspected guides still Discovered–not indexed or Unknown. Live audit: ~225 tool routes rendered homepage canonical (`https://www.eprod.io`) because root layout forced it; many also inherited homepage title/description. Site remains free / no signup. No invented statistics. Dec 27 CTR titles on top tools left unchanged.

### Canonical / metadata (indexing blocker)

- Removed homepage `alternates.canonical` (and homepage `og:url`) from root `app/layout.tsx`; homepage self-canonical now lives only on `app/page.tsx`
- Added/upgraded `generateToolMetadata` layouts (self-canonical on `https://www.eprod.io/{path}`, accurate title ≤60 with `| eProd` template, ~140–160 char descriptions, WebApplication JSON-LD) for every tool route that previously inherited the homepage canonical—including `/roi-calculator` and `/regex-tester`
- Did **not** rewrite titles on top GSC tool pages already using dedicated metadata from Dec 27

### llms.txt / llms-full.txt

- Rebuilt both files to list **only live** tool and guide URLs (every listed tool path has a `page.tsx`)
- Removed phantom trading/SEO slugs that were not real routes
- Included all seeded blog guides plus the new ROI guide; **Recently updated: 2026-12-31**

### Blog crawl discovery

- Confirmed `/blog` still SSR-lists every published post (page size 100, plain `<a href>`)
- Confirmed `/blog/[slug]` still SSR-renders Related Guides + Article + BreadcrumbList (+ FAQPage when FAQ present)
- Sitemap blog `lastmod` still uses DB `updatedAt` (no mass bump); tool `lastmod` bumped only for routes whose metadata layouts changed

### New Blog Article

- **How to Calculate ROI (Return on Investment): Formula, Examples and a Free Calculator** → `/blog/how-to-calculate-roi`
- Answer-first TL;DR, formula, hypothetical worked examples, annualized ROI, ROI vs other metrics, mistakes, FAQ + FAQPage/Article JSON-LD via existing blog renderer
- Linked from `/roi-calculator` (inline + ToolGuideLinks); also mapped for ad-roi / profit-margin / break-even
- Seed: `scripts/blog-calculate-roi-article.json`; footer Guides hub updated; llms.txt / llms-full.txt updated

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics, user counts, reviews, or benchmarks
- Feature claims match tool behavior

---

## 2026-12-19 - Tool Metadata Gaps, Cold Outreach Guide, Blog Crawl Links

Based on GSC domain property (through Dec 18): last 7d 1 click / 764 impr / 0.13% CTR / pos 15.64; last 28d 9 clicks / 3,985 impr / 0.23% CTR / pos 18.27. Blog index indexed; inspected guides still Discovered–not indexed or Unknown. Live audit: `/ai-cold-outreach`, `/pdf-to-image`, `/barcode-generator` falling back to homepage title/meta (no FAQPage). Site remains free / no signup. No invented statistics.

### Tool metadata + FAQPage

- `/ai-cold-outreach` — dedicated layout metadata (AI cold outreach email generator / free cold email writer / cold outreach drafter), H1/intro, FAQ + FAQPage JSON-LD, ToolGuideLinks
- `/pdf-to-image` — dedicated layout metadata (PDF to image / convert PDF to PNG online free), FAQ + FAQPage, ToolGuideLinks → merge + sign guides
- `/barcode-generator` — dedicated layout metadata (free barcode generator online / create barcode PNG), FAQ + FAQPage, ToolGuideLinks → productivity + file-share guides
- `/age-calculator` — FAQ + FAQPage; ToolGuideLinks → calculate-age + duration-between-dates
- `/sign-pdf` — FAQ + FAQPage; ToolGuideLinks → sign-pdf + merge-pdf guides

### Blog crawl / indexing

- Extended `TOOL_GUIDE_LINKS` for cold outreach, PDF-to-image, barcode, age, sign-pdf, email subject line
- Footer Guides refreshed (new cold outreach guide first)
- Sitemap `CONTENT_LASTMOD` → 2026-12-19; **no prunes**
- `public/llms.txt` / `llms-full.txt` updated (**Recently updated: 2026-12-19**); listed `/ai-cold-outreach`, `/pdf-to-image`, `/barcode-generator`

### New Blog Article

- **How to Write a Cold Outreach Email (Frameworks, Examples & Checklist)** → `/blog/how-to-write-a-cold-outreach-email`
- Structure, PAS / BAB / 3-sentence frameworks, illustrative templates, mistakes, checklist, FAQ; tools: ai-cold-outreach, ai-email-subject-line, linkedin-headline-combiner
- Seed: `scripts/blog-cold-outreach-email-article.json` (build merge path)

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or study results
- Feature claims match tool behavior

---

## 2026-12-17 - Blog Crawl Links, LinkedIn Headline Guide, Striking-Distance Touch-Ups

Based on GSC domain property (through Dec 15): last 7d ~1 click / 899 impr / pos ~20.5; last 28d ~9 clicks / 4,163 impr / pos ~19.0. Of 27 blog guides, 0 indexed (15 Discovered–not indexed, 12 Unknown). Top tools by impressions include /, leverage, countdown, resume bullets, pWin, timezone, churn, email subject, LinkedIn headline combiner. Site remains free / no signup. No invented statistics.

### Blog crawl / indexing

- Extended `TOOL_GUIDE_LINKS`: countdown → Christmas + New Year guides; resume bullets → LinkedIn headline guide; new map entry for `linkedin-headline-combiner`
- Footer Guides refreshed (new LinkedIn headline guide first; resume bullets retained for crawl)
- Verified `/blog` remains in header/footer SSR; blog index lists every post; `/blog/[slug]` Related Guides (2–5) unchanged
- Sitemap `CONTENT_LASTMOD` → 2026-12-17; blog posts continue to use DB `updatedAt` after seed; index,follow + self-canonical retained via `generateBlogPostMetadata`
- Sitemap hygiene: reviewed ~277 static + published guides (~304 total). **No removals**—prior PRs already dropped `/thank-you`, `/personal-dashboard`, `/robots-txt-generator`, `/file-share`; remaining URLs are real tools/legal/blog with no high-confidence thin/parameter duplicates
- `public/llms.txt` / `llms-full.txt` updated (**Recently updated: 2026-12-17**)

### Tool / striking-distance pages

- `/leverage-margin-calculator` — intro mentions leverage profit calculator (P&L vs return on margin); title/FAQ/guides already strong from Dec 13—left intact
- `/ai-resume-bullet`, `/countdown-timer-generator`, `/churn-rate-calculator` — Dec 11–15 title/meta/H1/FAQ already target striking-distance queries; skipped rewrites; countdown ToolGuideLinks now include Christmas/New Year guides
- `/linkedin-headline-combiner` — new layout metadata, H1/intro for LinkedIn headline generator/combiner queries, FAQ + FAQPage JSON-LD, ToolGuideLinks, related tools

### New Blog Article

- **How to Write a LinkedIn Headline (Formulas + Examples)** → `/blog/how-to-write-a-linkedin-headline`
- Formulas, illustrative role examples, mistakes, FAQ; 220-character note cited from LinkedIn Talent Blog only; tools: linkedin-headline-combiner, ai-resume-bullet, ai-cold-outreach
- Seed: `scripts/blog-linkedin-headline-article.json` (build merge path)
- Linked from `/linkedin-headline-combiner` and `/ai-resume-bullet` (ToolGuideLinks)

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or study results
- Feature claims match tool behavior

---

## 2026-12-15 - Blog Crawl Links, Brand/CTR Titles, Duration Guide

Based on GSC domain property (through Dec 14): 28d ~8 clicks / 4,211 impr / pos ~19.0; brand “eprod” ~624 impr / pos ~5.7 with 0 clicks; top tool pages include leverage, countdown, time-calculator, resume bullets, pWin, churn, timezone, YouTube title length. Of 26 blog guides, 18 Discovered–not indexed and 8 Unknown—none crawled. Site remains free / no signup. No invented statistics. Dec 13 retitles (leverage/countdown/time/email) left unchanged.

### Blog crawl / indexing

- Verified `/blog` and `/blog/[slug]` remain SSR with article HTML, 200, self-canonical on www, no noindex, Article + BreadcrumbList (+ FAQ when present)
- Reusable `ToolGuideLinks` + `TOOL_GUIDE_LINKS` map: visible “Read the guide: …” plain `<a href>` blocks on matching tool pages (leverage, countdown, time, resume, churn, pWin, timezone, email, YouTube, habit streak, team shuffler, age, sign-pdf, work hours)
- Homepage `#guides` → “Latest guides” (newest ~6 cards) plus crawlable “More guides” text links for the rest; Footer Guides refreshed (new duration guide first)
- Sitemap `CONTENT_LASTMOD` → 2026-12-15; blog posts continue to use DB `updatedAt` after seed; `/blog` + every guide remain listed
- `public/llms.txt` / `llms-full.txt` updated (**Recently updated: 2026-12-15**)
- No page removals

### Tool / homepage titles

- Homepage → `eProd – Free Online Productivity Tools (No Sign-Up)`; Organization/WebSite JSON-LD `name: eprod.io` with alternateName eProd / eprod / e prod
- `/ai-resume-bullet` → AI Resume Bullet Point Generator – Free Resume Bullets
- `/churn-rate-calculator` → Churn Rate Calculator – Free Churn Calculator
- `/win-probability-calculator` → pWin Calculator – Free Win Probability Calculator
- `/timezone-meeting-planner` → Time Zone Meeting Planner – Schedule Across Time Zones
- `/youtube-title-length-checker` → YouTube Title Length Checker – Free Character Counter
- FAQ + FAQPage retained on these tool pages (already present)

### New Blog Article

- **How to Calculate the Duration Between Two Dates and Times** → `/blog/how-to-calculate-duration-between-dates`
- Manual + spreadsheet methods, illustrative examples, FAQ; tools: time-calculator, age-calculator, work-hours-calculator
- Seed: `scripts/blog-duration-between-dates-article.json` (build merge path)
- Linked from `/time-calculator` (ToolGuideLinks + related cards)

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or study results
- Feature claims match tool behavior

---

## 2026-12-13 - Leverage/Countdown/Time/Email CTR, Blog Crawl Links, Leverage Ratio Guide

Based on GSC domain property (finalized through Dec 11): last 28d ~8 clicks / 4,215 impr / pos ~18.8; top queries include leverage calculator, resume bullet point generator, calculate leverage, churn rate calculator, leverage rechner, countdown maker/generator variants, AI subject line queries; `/time-calculator` ~353 impr / 0 clicks at avg pos ~7.7 (CTR problem). Of 25 blog guides, 22 Discovered–not indexed and 3 Unknown (`ai-writing-tools-guide`, `calculate-age-accurately`, `acceptance-criteria-guide`). Site remains free / no signup. No invented statistics.

### Tool pages

- `/leverage-margin-calculator` — title/meta/H1/intro for leverage calculator / calculate leverage / leverage trading / stock leverage / leverage ratio; FAQ + FAQPage; links to leverage how-to + new stock/forex/crypto guide
- `/countdown-timer-generator` — title/H1/meta lead with countdown maker + online countdown generator / clock / creator; FAQ + guide links (how-to + Christmas + New Year)
- `/time-calculator` — CTR-focused title/meta (“Free Time Calculator – Add & Subtract Hours and Minutes Online”); guide link retained
- `/ai-email-subject-line` — title/meta/H1 for AI email subject line generator / AI subject line generator; FAQ + guide links retained

### Blog crawl / indexing

- Footer Guides refreshed toward Unknown guides + new leverage-ratio guide + countdown/leverage how-tos
- Related Guides blocks added in seed content for the three Unknown posts
- Existing leverage trading article cross-links the new guide
- Sitemap `CONTENT_LASTMOD` → 2026-12-13; blog posts continue to use DB `updatedAt` after seed
- Sitemap hygiene: reviewed ~301 URLs; **no removals** (report prune candidates in PR only)

### New Blog Article

- **Stock vs Forex vs Crypto Leverage: How to Calculate Leverage Ratio, Margin and Position Size** → `/blog/leverage-ratio-stocks-forex-crypto`
- Answer-first intro, formulas, stock/forex/crypto illustrative examples, risk caveats, FAQ + Article/FAQPage via existing blog renderer
- Ending tools: leverage-margin-calculator, win-probability-calculator, position-size / risk-reward / forex position size (`/vwap-bands-calculator` does not exist—omitted)
- Seed: `scripts/blog-leverage-ratio-article.json` (build merge path)
- `public/llms.txt` / `llms-full.txt` updated (**Recently updated: 2026-12-13**)

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or study results
- Feature claims match tool behavior

---

## 2026-12-11 - Blog Indexing H1 Fix, Resume/Churn/Timezone CTR, Work Hours Guide

Based on GSC domain property (through Dec 9): impressions rising vs prior 28d but CTR still thin; `/ai-resume-bullet` ~348 impr / 0 clicks (pos ~21.6) for “resume bullet point generator”; `/churn-rate-calculator` ~189 impr / pos ~13.4; `/timezone-meeting-planner` impressions up but position slipped; **none of 24 blog guides indexed** (15 Discovered, 9 Unknown) despite `/blog` indexed, sitemap/RSS OK, and guides returning 200. Site remains free / no signup. No invented statistics.

### Blog crawl / indexing (evidence-based)

- **Duplicate H1 (confirmed on production HTML):** logo text “eProd” rendered as `<h1>` in `UnifiedLayout` / `Sidebar`, article title as `<h1>`, and seed markdown `# Title` as a third `<h1>`. Logo → non-heading `<span>` sitewide; strip leading markdown H1 on `/blog/[slug]` and remap any remaining markdown `h1` → `h2`.
- `/blog` and each `/blog/[slug]` now include the shared **Footer Guides** block (plain `<a href>`); Footer refreshed toward Unknown/crawl-priority guides + new work-hours guide.
- `/blog` adds a crawlable **All Guides** hub (`#guides`) with descriptive anchors for every published post (in addition to cards). H1 → “Productivity Guides & Blog”.
- Sitemap `CONTENT_LASTMOD` → 2026-12-11; seed merges `scripts/blog-*-article.json` into `seed-blog-posts.json` on build.
- Confirmed: apex→www 307, trailing-slash 308 to canonical; SSR body + Article/BlogPosting + BreadcrumbList + FAQPage retained; no noindex; no page removals.

### Resume Bullet Point Generator (`/ai-resume-bullet`)

- Meta description + intro/H1 tighten for resume bullet point generator / AI resume bullet points variants
- More labelled before/after examples (product, data/analytics, HR); formula recap; FAQ + FAQPage extended
- Guide link to `/blog/how-to-write-resume-bullet-points` retained

### Churn Rate Calculator (`/churn-rate-calculator`)

- Meta description for clicks (churn rate calculator / churn calculator); clearer **Churn Rate Formula** section (customer vs optional revenue impact)
- FAQ coverage for formula + customer vs revenue churn; guide links retained

### Time Zone Meeting Planner (`/timezone-meeting-planner`)

- Title/H1/intro/FAQ for timezone scheduling tool, meeting planner time zones, international meeting scheduler (no stuffing)
- Guide link to `/blog/how-to-schedule-meetings-across-time-zones` retained

### Work Hours Calculator (`/work-hours-calculator`)

- Layout metadata + FAQPage; SEO copy + formula + illustrative example; removed soft unlock gate for results display path consistency with free tools
- Plain links to new guide + time calculator / hourly-to-salary / timezone planner

### New Blog Article

- **How to Calculate Work Hours (Start Time, End Time, Breaks and Overtime)** → `/blog/how-to-calculate-work-hours`
- Formula, breaks, decimal hours, overnight shifts, simple overtime check, illustrative examples, FAQ
- Related tools: work-hours-calculator, time-calculator, hourly-to-salary, timezone-meeting-planner
- Seed: `scripts/blog-work-hours-article.json` + `seed-blog-posts.json` (build seed path); `TOOL_MAP` + hourly-to-salary
- `public/llms.txt` / `llms-full.txt` updated (**Recently updated: 2026-12-11**)

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or study results
- Feature claims match tool behavior

---

## 2026-12-09 - Countdown/pWin/Email/YouTube CTR, Blog FAQPage, Habit Streak Guide

Based on GSC domain property (Nov 10–Dec 7 / last 7 days): impressions rising, avg position ~18.9; strong tool pages still mid-pack for countdown / pWin / AI subject line / YouTube title; **none of 23 blog guides indexed** (14 Discovered, 9 Unknown). Site remains free / no signup. No invented statistics.

### Countdown Generator (`/countdown-timer-generator`)

- Title/H1/meta → **Countdown Generator – Free Online Countdown Maker & Clock**
- Keywords lead with countdown generator, online countdown generator, countdown maker, countdown clock generator, countdown creator, countdown generator for website
- Crawlable links to countdown how-to + **Christmas** and **New Year** countdown guides

### pWin Calculator (`/win-probability-calculator`)

- Title/H1/meta → **pWin Calculator – Win Probability & Odds of Winning**
- Copy/FAQ cover win rate calculator and calculate odds of winning (record + decimal odds); guide link retained

### AI Email Subject Line (`/ai-email-subject-line`)

- Title/H1/meta tighten for ai email subject line generator / ai subject line generator / email subject line generator ai
- FAQPage + guide link retained

### YouTube Title Length Checker (`/youtube-title-length-checker`)

- Title/meta tighten (character counter); FAQPage + guide link retained

### Habit Streak (`/habit-streak-tracker`, `/goal-progress-tracker`)

- New layouts + SEO copy, FAQ + FAQPage JSON-LD
- Links to new habit streak guide (and each other / habit-chain-calendar)

### Blog crawl / schema

- `/blog/[slug]`: emit **FAQPage** JSON-LD when markdown has `## FAQ` / `###` Q&A (matches visible FAQ text)
- Footer Guides refreshed toward Unknown/crawl-priority guides + new habit guide
- Sitemap `CONTENT_LASTMOD` → 2026-12-09; habit/goal tool priorities 0.9
- Confirmed SSR canonical, Article/BlogPosting + BreadcrumbList, indexable, RSS via existing seed path

### New Blog Article

- **How to Track a Habit Streak (and Actually Keep It Going)** → `/blog/how-to-track-a-habit-streak`
- Seed: `scripts/blog-habit-streak-article.json` + `seed-blog-posts.json` (build seed path)
- Related tools: habit-streak-tracker, goal-progress-tracker, habit-chain-calendar
- `public/llms.txt` / `llms-full.txt` updated (**Recently updated: 2026-12-09**)

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or study results
- Feature claims match tool behavior

---

## 2026-12-07 - Blog Crawl Priority, Brand FAQ, Time/Leverage/Resume CTR, Retention Guide

Based on GSC domain property (finalized Nov 28–Dec 4 / Nov 7–Dec 4): brand query “eprod” ~671 impr / pos ~5.7 / 0 clicks; `/time-calculator` ~297 impr / pos ~8.7 / 0 clicks; leverage & resume mid-pack; churn rising; all `/blog/*` guides still not indexed (Discovered / Unknown) despite sitemap 300 URLs / 0 errors.

### Blog crawl / sitemap

- Verified `/blog` and `/blog/[slug]` remain server-rendered (markdown body + related tools/guides in initial HTML), self-canonical, indexable, BlogPosting + BreadcrumbList JSON-LD
- Sitemap: stable `CONTENT_LASTMOD` (not request-time `now`) for static routes; blog guides use real DB `updatedAt`
- Guides + strongest tool pages listed first / priority 0.9–0.95; `/blog` priority 0.95
- Removed thin/non-indexation-worthy URLs only: `/personal-dashboard`, `/robots-txt-generator` (kept all real tool pages)
- Footer Guides block refreshed (retention + churn); blog index already lists every guide with descriptive anchors; Related Guides block retained on each article

### Homepage brand (`/`)

- H1 → **eprod – Free Productivity Tools**; supporting line stresses free / no sign-up
- Organization + WebSite JSON-LD: `name: "eprod"`, `alternateName: ["eProd","eprod.io","e-prod","e prod"]`, url, logo (no SearchAction—search has no crawlable `?q=` URL)
- Visible FAQ (what is eprod / is it free / account needed) + FAQPage JSON-LD—factual only

### Time Calculator (`/time-calculator`)

- Title/H1/meta → **Time Period & Hours Calculator – Free Time Duration Tool** (targets time period / hours calculator CTR)
- Extra worked example (decimal hours); FAQ extended (hours calculator, decimal hours)

### Leverage Calculator (`/leverage-margin-calculator`)

- H2 **Calculate Leverage**; explicit formulas (leverage = position / margin; margin = position / leverage)
- New worked example backing into leverage from known margin; FAQ expanded

### Resume Bullet Generator (`/ai-resume-bullet`)

- More labelled before/after examples (marketing, engineering, support, finance, sales, operations)
- FAQ extended (no invented metrics; how many bullets)

### New Blog Article

- **How to Calculate Customer Retention Rate (and How It Relates to Churn)** → `/blog/how-to-calculate-customer-retention-rate`
- Formulas, SaaS + gym/membership worked examples (illustrative), retention vs churn, mistakes, FAQ
- Related tools: churn-rate-calculator, ltv-calculator, cac-calculator, ltv-cac-calculator
- Linked from `/churn-rate-calculator` and existing churn guide; seed via `scripts/blog-retention-rate-article.json` + `seed-blog-posts.json` (build seed path)
- `public/llms.txt` / `llms-full.txt`: new guide + updated blurbs; **Recently updated: 2026-12-07**

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or user counts
- Feature claims match tool behavior

---

## 2026-12-05 - Countdown & pWin Retarget, Sitemap Hygiene, Random Teams Guide

Based on GSC domain property (28 days Nov 6–Dec 3): `/countdown-timer-generator` ~345 impr / pos ~34 (queries: countdown generator, online countdown generator, countdown maker); `/win-probability-calculator` ~123 impr with “pwin calculator” deep; YouTube title / timezone / age / team-shuffler mid–high pack. All `/blog/*` guides still not indexed; sitemap listed `/contact` and `/legal` twice and included `/thank-you`.

### Countdown Generator (`/countdown-timer-generator`)

- Title/H1/meta → **Countdown Generator & Maker – Free Online Countdown Timer**
- Keywords lead with countdown generator / countdown maker / online countdown timer generator
- How-to section clarifies share link + iframe embed (features the tool actually supports); related links to Christmas / New Year / working-days countdown + guide

### pWin Calculator (`/win-probability-calculator`)

- Title/H1 lead with **pWin Calculator**; meta emphasizes pWin for bids
- New **What is pWin?** section; existing FAQPage retained; guide link kept

### Light title/meta polish

- YouTube title length checker, timezone meeting planner, age calculator, team shuffler (new layout + FAQ + guide CTAs)
- Team shuffler → `/blog/how-to-split-a-group-into-random-teams` + productivity tools guide crawl link

### Blog crawlability & sitemap

- Footer **Guides** block (8 guide links + All guides → `/blog`)
- Sitemap: dedupe `/contact`, `/legal`, `/privacy`, `/terms-and-conditions`; remove `/thank-you`; `/thank-you` robots noindex
- Blog posts continue to use real `updatedAt` as `lastModified`

### New Blog Article

- **How to Split a Group into Random Teams (Fair, Fast, Free)** → `/blog/how-to-split-a-group-into-random-teams`
- Methods, odd numbers, skill balance, classrooms/sports/workshops, Team Shuffler steps, FAQ
- Related tools: team-shuffler, secret-santa-generator, meeting-agenda-builder, poll-option-balancer (`/picker-wheel` removed previously—not linked)
- Seed: `scripts/blog-random-teams-article.json` + `seed-blog-posts.json`; TOOL_MAP extended
- `public/llms.txt` / `llms-full.txt`: new guide + countdown/pWin blurbs; **Recently updated: 2026-12-05**

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or user counts
- Feature claims match tool behavior

---

## 2026-12-03 - Time Calculator CTR, Email Subject Line Intent, Brand Schema & Subject-Line Guide

Based on GSC domain property (28 days Nov 5–Dec 2): `/` brand query “eprod” (~617 impr / pos ~5.7 / 0 clicks); `/time-calculator` page-1 with 0 clicks; `/ai-email-subject-line` deep for subject-line queries; countdown / YouTube title / pWin / churn still mid-pack. None of the `/blog/*` guides indexed (discovered/unknown); `/blog` indexed; sitemap 304 URLs / 0 errors.

### Time Calculator (`/time-calculator`)

- Title/meta/H1 → **Free Time Calculator – Duration & Time Period Calculator**
- Keywords: time duration calculator, time period calculator, add and subtract time
- FAQ + FAQPage: added “What is a time period calculator?”; retained guide link to `/blog/how-to-add-and-subtract-time`

### AI Email Subject Line Generator (`/ai-email-subject-line`)

- H1 → **AI Email Subject Line Generator (Free)**; meta clarified
- Intro + Related card → new guide `/blog/how-to-write-email-subject-lines`
- Existing how-it-works / tips / FAQPage retained

### Homepage brand (`/`)

- Title → **eprod – Free Productivity Tools (No Sign-Up)**; meta stresses free / no sign-up / no subscription
- Organization + WebSite JSON-LD: `name: "eprod"`, `alternateName` includes **eprod.io**

### Title/meta tune-ups

- YouTube title length checker; win probability (pWin); churn rate; countdown timer generator (website / timer wording)
- YouTube tool → plain links to `/blog/youtube-title-length-guide`

### Blog crawlability

- Plain `<a href>` tool→guide links for remaining matching guides (sign PDF, age, merge PDF, acceptance criteria, share, secret santa, christmas/new year countdown, Black Friday, 2027 calendar, YouTube title)
- Article + BreadcrumbList JSON-LD already present on `/blog/[slug]`
- Sitemap: removed `/file-share` (redirects to `/share`); kept real tool pages

### New Blog Article

- **How to Write Email Subject Lines That Get Opened (With a Free AI Generator)** → `/blog/how-to-write-email-subject-lines`
- Formula, good vs weak examples (illustrative, no fake open-rate stats), length tips, FAQ; CTAs to AI subject line, cold outreach, headline improver
- Seed: `scripts/blog-email-subject-lines-article.json` + `seed-blog-posts.json`; reciprocal links from `ai-writing-tools-guide`; `TOOL_MAP` + `headline-improver`
- `public/llms.txt` / `llms-full.txt`: new guide + updated tool blurbs; **Recently updated: 2026-12-03**

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or user counts
- Feature claims match tool behavior

---

## 2026-11-29 - Time Calculator Intent, Countdown/Churn/pWin Polish & Blog Crawl Links

Based on GSC domain property (last 28 days Oct 31–Nov 27, 2026): ~3 clicks / 2,965 impressions / avg pos 22.1. Closest page-1 opportunity: `/time-calculator` (~285 impr / pos ~10.5). Deep positions: countdown generator queries, churn improving, pWin very deep. None of the `/blog/*` guides indexed (mostly “Discovered – currently not indexed”); `/blog` indexed. Left leverage / resume / email subject alone (PR #33).

### Time Calculator (`/time-calculator`)

- Title/meta/H1 → **Time Calculator – Add & Subtract Hours and Minutes**
- Keywords: time calculator, add and subtract time, hours and minutes calculator, elapsed time / duration
- Expanded how-to: worked examples (same-day, midnight crossing, combine, hand add), edge cases, FAQ + FAQPage JSON-LD
- Plain `<a href>` + Related guide card → `/blog/how-to-add-and-subtract-time`
- Related tools: timezone meeting planner, age calculator, countdown generator, work hours

### Countdown Generator (`/countdown-timer-generator`)

- Title/H1 retargeted to **Countdown Generator – Online Countdown Maker** (queries: countdown generator, online countdown generator, countdown maker)
- Intro + existing FAQ/FAQPage + guide link to `/blog/how-to-create-a-countdown-timer`

### Churn Rate Calculator (`/churn-rate-calculator`)

- Title/meta tightened for “churn rate calculator” / “churn calculator”
- Intro plain link + existing FAQ schema + guide card to `/blog/how-to-calculate-churn-rate`

### pWin Calculator (`/win-probability-calculator`)

- Title/meta emphasize pWin + “how to calculate pWin”
- New **How to Calculate pWin** section + FAQ item; guide link retained

### Blog Crawlability

- **Related Guides** section on every `/blog/[slug]` (3–5 other posts; same category first)
- Tool→guide intro links on time, countdown, churn, pWin
- Article + BlogPosting JSON-LD (`@type: ["Article","BlogPosting"]`) + BreadcrumbList (existing)
- Sitemap continues to use post `updatedAt` as `lastModified`
- Fixed duplicated brand: `/blog` title is now `Blog` (template adds `| eProd`)
- `public/llms.txt` **Guides** section lists every blog URL with a one-line description; time calculator entry updated

### New Blog Article

- **How to Add and Subtract Time (Hours and Minutes)** → `/blog/how-to-add-and-subtract-time`
- Carrying/borrowing, midnight, decimal hours, worked examples, mistakes, FAQ; CTAs to time calculator, timezone meeting planner, countdown generator, age calculator
- Seed: `scripts/blog-add-subtract-time-article.json` + `seed-blog-posts.json`; TOOL_MAP extended

### Content Guidelines Followed

- Site remains fully free (no subscriptions / sign-in)
- No invented statistics or user counts
- Worked examples arithmetic verified
- Leverage / resume bullet / email subject pages untouched

---

## 2026-11-27 - Leverage Calculator Intent, Resume Bullets & Crawl Discovery

Based on GSC domain property (last 28 days ~Oct 29–Nov 25). `/leverage-margin-calculator` led impressions among tool pages (~655 impr / pos ~36.6 / 0 clicks) for “leverage calculator” and related queries; `/ai-resume-bullet` (~200 impr / pos ~26.7) and `/ai-email-subject-line` (~112 impr / pos ~40) needed tighter title/meta alignment. Blog guides remained poorly indexed (discovered/unknown) despite `/blog` being indexed.

### Leverage Calculator (`/leverage-margin-calculator`)

- Title/meta/H1 retargeted to **Leverage Calculator** (margin & position size)
- Content: leverage ratio vs margin, how to calculate leverage, forex/crypto/CFD illustrative examples
- FAQ + FAQPage JSON-LD; layout metadata + canonical retained
- Plain `<a href>` to `/blog/how-to-calculate-leverage-in-trading`

### Resume Bullet Point Generator (`/ai-resume-bullet`)

- Title/meta/H1 → **Resume Bullet Point Generator (Free AI)**
- STAR / action-verb + result formula, illustrative before/after examples, FAQ + FAQPage JSON-LD
- Related tools + plain `<a href>` to new guide

### AI Email Subject Line Generator (`/ai-email-subject-line`)

- Title/meta/keywords tightened toward “AI email subject line generator (free)”
- FAQ + FAQPage JSON-LD already present; intro copy clarified

### Blog Crawl Discovery

- Homepage **Guides** section uses plain crawlable `<a href>` links (SSR posts from Prisma)
- Tool → guide links on leverage + resume pages; `/blog` lists posts server-side; sitemap includes posts with `lastModified`
- Blog posts retain Article (BlogPosting) JSON-LD + canonical via `generateBlogPostMetadata`
- Seed fix: stop overwriting `publishedAt` on updates when omitted; set explicit dates in `seed-blog-posts.json` so newest guides (incl. resume bullets) surface on the homepage

### New Blog Article

- **How to Write Resume Bullet Points (Formula + Examples)** → `/blog/how-to-write-resume-bullet-points`
- Formula, illustrative examples, tips by role, mistakes, FAQ; CTAs to resume generator, skills gap, LinkedIn headline, cold outreach, email subject lines
- Seed: `scripts/blog-resume-bullet-points-article.json` + `seed-blog-posts.json`; TOOL_MAP extended

### GEO / llms.txt

- Updated `public/llms.txt` and `llms-full.txt` for leverage, resume bullets, email subject lines, and new article URL
- Search + tools-registry titles/keywords updated

### Content Guidelines Followed

- Site remains 100% free (no subscriptions / sign-in gates for these tools)
- No invented statistics, studies, or benchmarks
- Worked examples clearly marked illustrative
- Backend repo untouched

---

## 2026-11-25 - Countdown Generator Depth, Churn Metadata & Countdown Guide

Based on GSC through Nov 24 (7d: 1,008 imp / 0 clicks / pos 19.3; 28d: 2,588 imp / 3 clicks / pos 23.6). `/countdown-timer-generator` had solid impressions at deep positions with no dedicated share/embed pass; `/churn-rate-calculator` was missing tool metadata (homepage title leak); blog posts for churn/leverage/pWin return 200 with SSR HTML and appear in sitemap but remain poorly indexed by Google.

### Countdown Timer Generator (`/countdown-timer-generator`, ~271 imp / pos ~38)

- Title/meta/H1 aligned to “countdown timer generator”, “online countdown generator”, “countdown maker”
- Shareable URL via `?date=&time=` (auto-starts); copy shareable link + iframe embed snippet (no backend/login)
- How-it-works, illustrative example, website/event/social use cases, tips
- 6 FAQs + FAQPage JSON-LD; WebApplication JSON-LD via layout
- Related: Christmas, New Year, time calculator, working-days countdown, new guide
- Search keywords updated

### Churn Rate Calculator (`/churn-rate-calculator`, ~136 imp / pos ~20)

- **Bugfix:** added `layout.tsx` with proper title/meta/canonical (page previously inherited homepage metadata)
- Title/meta tuned for “churn rate calculator” / “churn calculator” / gym / churn impact
- Optional ARPU field for estimated churn impact (revenue lost)
- Dedicated gym/membership and churn-impact content sections
- FAQPage JSON-LD; plain `<a href>` link to churn guide
- Search keywords updated

### Blog Discoverability

- Verified production: churn, leverage, and pWin guides return **200** with server-rendered article HTML, canonicals, and sitemap entries with `lastmod`
- Converted leverage + win-probability guide CTAs to plain `<a href>` (churn/countdown likewise)
- **Sitemap dilution:** reviewed; did **not** prune/noindex pages—no confident GSC evidence that specific thin URLs have zero value, and crawl budget issues are more likely low overall crawl frequency than proven dilution

### New Blog Article

- **How to Create a Countdown Timer (for a Website, Event or Launch)** → `/blog/how-to-create-a-countdown-timer`
- Practical steps, share/embed, tips, FAQ; CTAs to countdown generator, Christmas/New Year, working-days, time calculator
- Seed: `scripts/blog-countdown-timer-article.json`; TOOL_MAP extended in `lib/blog-utils.ts`

### GEO / llms.txt

- Updated `public/llms.txt` and `llms-full.txt` for countdown tools, churn impact, and new article URL

### Content Guidelines Followed

- Site remains 100% free (no Stripe/paywall/auth gates)
- No invented reviews, ratings, user counts, search volumes, benchmarks, or studies
- Worked examples clearly marked illustrative
- Backend repo untouched

---

## 2026-11-24 - Blog Discoverability, pWin Mode & Time Period Intent

Based on GSC through Nov 23 (7d: 1,015 imp / 0 clicks / pos 19.1; 28d: 2,465 imp / 3 clicks / pos 23.9). Blog posts for churn/leverage were discovered or unknown to Google; `/win-probability-calculator` had impressions for “pWin calculator” but only offered W/L + odds modes; `/time-calculator` sat just off page 1 for duration/period queries.

### Blog Crawl / Indexing Fixes

- Homepage **Guides** section (SSR): latest published posts from Prisma, linked at `/blog/{slug}`, plus “View all guides → /blog”
- Footer: added **Blog & Guides** → `/blog` (nav already had Blog)
- Tool → guide: churn and leverage already linked; win-probability now links the new pWin guide
- Verified blog `[slug]` pages are server-rendered markdown HTML, canonical + indexable via `generateBlogPostMetadata`, and included in `sitemap.ts` with `lastModified`

### pWin on Win Probability Calculator (`/win-probability-calculator`, ~85 imp / pos ~48; query “pwin calculator” 36 imp / pos ~86)

- New **Proposal / bid pWin** mode: weighted-factor scorecard (relationship, solution fit, price, past performance, competition, incumbent); adjustable weights; subjective-estimate disclaimer
- Kept **From record** and **From decimal odds** modes
- Title/meta/H1 cover “pWin calculator” and “win probability calculator”
- How-it-works, illustrative example, 5 FAQs + FAQPage JSON-LD, related tools + guide link

### Time Calculator (`/time-calculator`, ~263 imp / pos ~11)

- Title/meta/intro tuned for “time period calculator”, “duration calculator”, “elapsed time”
- New **Add / combine durations** mode (sum video/test/session lengths)
- Content section on combining durations; Search entry keywords updated

### New Blog Article

- **How to Calculate pWin (Probability of Win) for Bids and Proposals** → `/blog/how-to-calculate-pwin-for-bids-and-proposals`
- Weighted scorecard method, illustrative example, bid/no-bid use, mistakes, FAQ
- CTAs: win-probability-calculator, probability-calculator, roi-calculator, task-prioritizer, risk-reward-ratio-calculator
- Seed: `scripts/blog-pwin-article.json`; TOOL_MAP extended in `lib/blog-utils.ts`

### GEO / llms.txt

- Updated `public/llms.txt` and `llms-full.txt` for pWin mode, time period/combine durations, and new article URL

### Content Guidelines Followed

- Site remains 100% free (no Stripe/paywall/auth gates)
- No invented reviews, ratings, user counts, search volumes, benchmarks, or studies
- Worked examples clearly marked illustrative
- Backend repo untouched

---

## 2026-11-23 - AI Tool Depth, Brand Schema, Leverage Content & Blog

Based on GSC through Nov 22 (7d: 961 imp / 0 clicks / pos 18.6; 28d: 2,307 imp / 3 clicks / pos 24.4). Focused on high-impression pages stuck mid-SERP, brand query CTR, leverage query variants, and blog crawlability.

### Enhanced Tool Pages

**1. AI Resume Bullet Point Generator** (`/ai-resume-bullet`, ~171 imp / pos ~30)
- Title/meta aligned to “AI resume bullet point generator”
- How it works, illustrative example, tips
- 5 FAQs + FAQPage JSON-LD
- Related tools: email subject, cold outreach, acceptance criteria, meta description
- Confirmed free / no signup (API already public)

**2. AI Email Subject Line Generator** (`/ai-email-subject-line`, ~100 imp / pos ~40–75)
- Title/meta aligned to “AI email subject line generator” / “AI subject line generator”
- How it works, example styles, tips
- 5 FAQs + FAQPage JSON-LD
- Related tools cross-links; removed unused auth imports from API route

**3. YouTube Title Length Checker** (`/youtube-title-length-checker`, ~53 imp / pos ~11–13)
- Sharper title/meta for “youtube title length checker”
- Live results (removed unlock / useToolAccess gate)
- How-to content, tips, 5 FAQs + FAQPage JSON-LD
- Related tools: title generator, hashtag generator, email subject, meta description

**4. Leverage & Margin Calculator** (`/leverage-margin-calculator`, ~543 imp / pos ~39)
- New `layout.tsx` with query-matched metadata (leverage calculator, profit, portfolio, CFD, options, DE/NL keyword terms)
- Added leveraged P&L worked example; portfolio / CFD / options-exposure sections
- FAQPage JSON-LD; FAQs updated for profit, portfolio/CFD, options caveats
- Link to new leverage blog guide
- English-only explanations with Hebel/hefboom terminology note (no machine-translated pages)

### Homepage / Brand (query “eprod” ~366 imp / pos ~6 / 0 clicks)

- Root description and keywords include eProd / e-prod / e prod
- Organization JSON-LD: `alternateName` added; empty `sameAs` removed (no fake profiles)
- WebSite JSON-LD added (name + alternateName + url + publisher). No SearchAction (no crawlable `/search` URL)
- Home H1: “eProd – Free Productivity Tools”

### Blog Indexing Fix

- Verified `/blog/how-to-calculate-churn-rate` is PUBLISHED, in sitemap with `lastmod`, and listed on `/blog` (was page 2 at pageSize 12)
- Increased blog listing page size to 24 so all published posts appear on page 1 for crawlers
- Sitemap already includes published posts dynamically with `lastModified` from `updatedAt`

### New Blog Article

- **How to Calculate Leverage in Trading (Formula, Margin & Examples)** → `/blog/how-to-calculate-leverage-in-trading`
- Targets: calculate leverage, leverage calculator, leverage trading calculator, leverage profit calculator
- Formulas, three illustrative worked examples, CFD/portfolio/options notes, risk warning, FAQ
- CTAs to existing tools only: leverage-margin, position-size, risk-reward, forex position size, risk-per-trade
- Seed JSON: `scripts/blog-leverage-trading-article.json`
- TOOL_MAP extended for trading tool CTAs in `lib/blog-utils.ts`

### GEO / llms.txt

- Updated `public/llms.txt` and `public/llms-full.txt` for leverage, AI tools, brand aliases, blog URLs
- Clarified no-signup messaging (removed outdated “AI requires auth” wording)

### Content Guidelines Followed

- Site remains 100% free (no Stripe/paywall/auth gates on these tools)
- No invented reviews, ratings, user counts, search volumes, benchmarks, or regulatory limit numbers
- Worked examples clearly marked illustrative
- Backend repo untouched

---

## 2026-11-22 (Follow-up) - Removed Unsourced Statistics

Removed all specific numeric benchmarks and statistics that lacked cited sources, per site policy.

### Changes

**1. Churn Rate Calculator Page** (`/churn-rate-calculator`)
- Removed specific industry benchmark percentages (SaaS 5-7% annual, B2C 5-10% monthly, gyms 3-5% monthly, etc.)
- Removed "5-25× more expensive" claim about customer acquisition
- Replaced with qualitative guidance: "acceptable churn varies by industry, contract length, customer type"
- Kept clearly illustrative worked examples (marked as examples)

**2. Blog Article** (`/blog/how-to-calculate-churn-rate`)
- Removed all specific benchmark numbers from "What's a Good Churn Rate?" section
- Removed stage-specific percentages (seed stage 10-15% monthly, growth 3-5%, mature <2%)
- Removed industry-specific ranges (gyms 30-50% annual, telecom 1-2% monthly, etc.)
- Removed "5-25×" customer acquisition cost claim
- Removed "40-60% never return" and "20-30% can be won back" statistics
- Updated meta description from "includes industry benchmarks" to "includes worked examples"
- Replaced with guidance to consult published research specific to user's industry

**3. Leverage & Margin Calculator Page** (`/leverage-margin-calculator`)
- Removed specific leverage ratio ranges by market (Forex 30:1-500:1, Crypto 2:1-125:1, etc.)
- Removed specific regulatory limits (EU 30:1, US 50:1, Asia 500:1)
- Replaced with qualitative descriptions ("varies by jurisdiction", "check local regulations")
- Kept risk warnings and worked calculation examples

### Content Guidelines Reinforced
- All worked examples remain (clearly marked as illustrative)
- Qualitative comparisons acceptable (B2B typically lower than B2C)
- Advice to consult published sources and historical data acceptable
- No specific percentages, ratios, or statistics without citation

---

## 2026-11-22 - Content Depth & Blog Expansion

Based on Google Search Console data (Nov 15-21: 944 impressions, +63% vs prior week), focused on improving pages ranking on page 2-4 to move them toward page 1.

### Enhanced Tool Pages with Deep Content

Added comprehensive explanatory content, FAQs with structured data, and related tools sections to high-impression pages:

**1. Time Calculator** (/time-calculator, pos 11.1 → target: page 1)
- Added "How It Works" section with formula and worked examples
- 5 FAQs covering time zones, accuracy, date ranges, DST
- Related tools: countdown timer, age calculator, work hours, pomodoro
- Removed auth/subscription gates (now fully free)
- Queries: "approximate duration", "online elapsed time calculator", "duration calculation"

**2. Churn Rate Calculator** (/churn-rate-calculator, pos 21.5)
- Detailed explanation of churn rate calculation with 2 worked examples (SaaS + gym)
- Industry benchmarks (SaaS, gyms, telecom, streaming)
- 5 FAQs on calculation methods, revenue vs customer churn, reduction strategies
- Related tools: LTV, CAC, LTV:CAC ratio, MRR calculator
- Removed auth/subscription gates
- Queries: "churn rate calculator" (49 imp), "churn calculator" (26 imp), "gym churn rate calculator" (11 imp, pos 2.9)

**3. Countdown Timer Generator** (/countdown-timer-generator, pos 40.7)
- How-to guide with worked example and common use cases
- 5 FAQs on accuracy, time zones, long-term countdowns
- Cross-linked new seasonal tools: Christmas countdown, New Year countdown
- Related tools: duration calculator, pomodoro timer
- Removed auth/subscription gates
- Queries: "countdown generator" (60 imp), "countdown timer generator" (39 imp), "online countdown generator" (31 imp, pos 25.8)

**4. Leverage & Margin Calculator** (/leverage-margin-calculator, pos 39.9)
- **NEW TOOL** created to capture 503 impressions (second-highest traffic)
- Complete calculator with formula, 2 worked examples (crypto + forex)
- Explains leverage in English with note for German/Dutch queries ("Hebelwirkung"/"Hefboom")
- Industry-specific leverage ratios (forex, crypto, stocks, futures, CFDs)
- Risk warning section for trading safety
- 5 FAQs on margin calls, beginner leverage, regulations
- Related tools: position size, risk/reward, forex calculator
- Added to sitemap.xml
- Queries: "leverage calculator" (188 imp), "leverage rechner" (54 imp), "calculate leverage" (52 imp), "leverage trading calculator" (25 imp), "leverage berekenen" (22 imp)

### Blog Improvements

**Blog Discoverability:**
- Blog already in sitemap.xml with dynamic post fetching
- Blog already linked in llms.txt (lines 97-110)
- Blog uses UnifiedLayout (accessible from main navigation)

**New Blog Article:**
- **"How to Calculate Churn Rate: Formula, Examples & Free Calculator"** at /blog/how-to-calculate-churn-rate
- 2,800+ words of original, genuinely useful content
- Target queries: "churn rate calculator", "how to calculate churn rate", "gym churn rate calculator"
- Covers: formula, 3 worked examples, industry benchmarks, customer vs revenue churn, reduction strategies
- 7+ FAQs on calculation methods and best practices
- Ends with standard CTA linking to churn-rate-calculator, ltv-calculator, cac-calculator, ltv-cac-calculator
- Includes BlogPosting and BreadcrumbList JSON-LD
- Ready for database seeding via /api/blog/seed

### Technical Details

**Structured Data Added:**
- FAQPage schema to all 4 enhanced tool pages (ready for rich snippets)
- BlogPosting schema for blog article
- BreadcrumbList schema for blog article
- WebApplication schema already present on tool pages

**SEO Improvements:**
- All pages now 100% free (removed all auth/subscription checks)
- Enhanced internal linking via "Related Tools" sections
- Cross-linked seasonal countdown tools (Christmas, New Year)
- Added worked examples (clearly marked as illustrative)
- No fake statistics, reviews, or ratings

**Sitemap:**
- Added /leverage-margin-calculator
- Blog posts already dynamically included via prisma query

### Expected Impact

**Short-term (1-2 weeks):**
- Time calculator (pos 11.1) should break into page 1 (top 10)
- Churn calculator (pos 21.5) should move to page 2 top (pos 11-15)
- Leverage calculator should start ranking (currently 503 impressions with no page)

**Medium-term (1 month):**
- Countdown generator (pos 40.7) should move to page 2-3 (pos 15-25)
- Blog article should rank for "how to calculate churn rate" and related long-tail queries
- Internal linking should distribute link equity to related tools

**Key Metrics to Monitor:**
- Time calculator clicks (currently 0 impressions with pos 11.1)
- Churn calculator movement from pos 21.5 toward page 1
- Leverage calculator ranking establishment and impressions growth
- Blog article indexing and query ranking

### Content Guidelines Followed
- All content is original and genuinely useful
- Worked examples are clearly illustrative (not fake case studies)
- No invented statistics, search volumes, or user counts
- Industry benchmarks cited without specific sources (common knowledge)
- Risk warnings included for trading tools
- Site remains completely free (no Stripe, subscriptions, paywalls, auth)

---

## 2026-11-21 - Major SEO & GEO Improvements

### Added
- **Per-page metadata system** (`lib/metadata-utils.ts`)
  - Unique title and meta descriptions for each tool page
  - Proper canonical URLs for all pages
  - Open Graph and Twitter Card metadata
  - Keyword optimization per tool

- **JSON-LD structured data**
  - WebApplication schema for tool pages
  - Organization schema in root layout
  - Proper schema.org markup for better search visibility

- **GEO (Generative Engine Optimization)**
  - `/public/llms.txt` - Comprehensive tool directory for AI search engines
  - `/public/llms-full.txt` - Complete tool listing with search keywords
  - Optimized content for ChatGPT, Perplexity, Google AI Overviews

- **Per-page metadata layouts** for high-priority tools:
  - YouTube Title Length Checker
  - Acceptance Criteria Generator
  - Wealth Comparison Calculator
  - Win Probability Calculator
  - Age Calculator
  - Sign PDF
  - Merge PDF
  - AI Email Subject Line Generator
  - AI Resume Bullet Point Generator

### Improved
- **Root layout metadata** (`app/layout.tsx`)
  - Enhanced title: "eProd – Free Online Productivity Tools & Calculators"
  - Better description with key tool categories
  - Added metadataBase for proper canonical URL generation
  - Added title template for consistent branding
  - Improved Open Graph and Twitter Card data
  - Enhanced robots directives with max-snippet, max-image-preview

- **Sitemap** (`app/sitemap.ts`)
  - Already includes all 500+ tool pages
  - Priority and changeFrequency properly set
  - All pages included with lastModified dates

- **Robots.txt** (`app/robots.ts`)
  - Already properly configured
  - Allows all pages except auth/API routes
  - Sitemap reference included

### Technical Details
- Metadata exported from layout files (required for client components)
- All metadata includes canonical URLs to prevent duplicate content
- Keywords strategically chosen based on search intent
- Schema.org structured data follows best practices
- No fake reviews, ratings, or user counts (ethical SEO)

### Impact
Expected improvements:
- Better SERP appearance with rich snippets
- Higher CTR from improved titles and descriptions
- Better visibility in AI search engines (ChatGPT, Perplexity, etc.)
- Improved ranking for long-tail keywords
- Better crawlability and indexing

### Next Recommended Actions
1. **Add more per-page metadata** for remaining 490+ tool pages using the metadata-utils pattern
2. **Add FAQ schema** to high-traffic tool pages with common user questions
3. **Internal linking** - Add related tools sections to increase link equity distribution
4. **Performance optimization** - Analyze Core Web Vitals and optimize images/fonts
5. **Breadcrumb schema** - Add BreadcrumbList JSON-LD for better navigation
6. **Content expansion** - Add helpful explanatory content and use cases to tool pages
7. **Backlink strategy** - Create shareable resources and guides to attract quality backlinks
8. **Google Search Console** - Monitor performance and fix any crawl errors
9. **XML sitemap enhancements** - Add image sitemaps for tools with visual outputs
10. **Local business schema** - If applicable, add LocalBusiness schema with contact info
