import prisma from "./prisma";
import { Metadata } from "next";

const SITE_NAME = "eProd";
const SITE_URL = "https://www.eprod.io";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaDescription: string | null;
  keywords: string | null;
  content: string;
  coverImage: string | null;
  relatedTools: string | null;
  category: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface RelatedTool {
  slug: string;
  title: string;
  description?: string;
}

const TOOL_MAP: Record<string, RelatedTool> = {
  "youtube-title-length-checker": {
    slug: "youtube-title-length-checker",
    title: "YouTube Title Length Checker",
    description: "Check if your YouTube title fits within the optimal character limit"
  },
  "sign-pdf": {
    slug: "sign-pdf",
    title: "Sign PDF",
    description: "Add your signature to PDF documents online for free"
  },
  "merge-pdf": {
    slug: "merge-pdf",
    title: "Merge PDF",
    description: "Combine multiple PDF files into a single document"
  },
  "age-calculator": {
    slug: "age-calculator",
    title: "Age Calculator",
    description: "Calculate age from date of birth with precision"
  },
  "acceptance-criteria-generator": {
    slug: "acceptance-criteria-generator",
    title: "Acceptance Criteria Generator",
    description: "Generate clear acceptance criteria for user stories"
  },
  "ai-email-subject-line": {
    slug: "ai-email-subject-line",
    title: "AI Email Subject Line Generator",
    description: "Free AI email subject line ideas for campaigns and outreach"
  },
  "ai-resume-bullet": {
    slug: "ai-resume-bullet",
    title: "Resume Bullet Point Generator",
    description: "Free AI resume bullet point generator—achievement-focused bullets"
  },
  "resume-skills-gap": {
    slug: "resume-skills-gap",
    title: "Resume Skills Gap Suggester",
    description: "Compare your resume language to a job description"
  },
  "linkedin-headline-combiner": {
    slug: "linkedin-headline-combiner",
    title: "LinkedIn Headline Combiner",
    description: "Free LinkedIn headline combiner / generator—role, specialty, and proof"
  },
  "ai-cold-outreach": {
    slug: "ai-cold-outreach",
    title: "AI Cold Outreach Writer",
    description: "Draft personalized cold outreach messages"
  },
  "headline-improver": {
    slug: "headline-improver",
    title: "Headline Improver",
    description: "Tighten short marketing headlines and titles"
  },
  "wealth-comparison-calculator": {
    slug: "wealth-comparison-calculator",
    title: "Wealth Comparison Calculator",
    description: "Compare wealth and income across different demographics"
  },
  "win-probability-calculator": {
    slug: "win-probability-calculator",
    title: "pWin / Win Probability Calculator",
    description: "Proposal pWin scorecard, win rate from record, and odds-implied probability"
  },
  "probability-calculator": {
    slug: "probability-calculator",
    title: "Probability Calculator",
    description: "General probability calculations for events and combinations"
  },
  "roi-calculator": {
    slug: "roi-calculator",
    title: "ROI Calculator",
    description: "Estimate return on investment for projects and proposals"
  },
  "ad-roi-calculator": {
    slug: "ad-roi-calculator",
    title: "Ad ROI Calculator",
    description: "Estimate return from advertising spend and revenue"
  },
  "profit-margin-calculator": {
    slug: "profit-margin-calculator",
    title: "Profit Margin Calculator",
    description: "Calculate gross margin from cost and selling price"
  },
  "breakeven-calculator": {
    slug: "breakeven-calculator",
    title: "Break-even Calculator",
    description: "Find units needed to cover fixed and variable costs"
  },
  "task-prioritizer": {
    slug: "task-prioritizer",
    title: "Task Prioritizer",
    description: "Rank work when deciding which opportunities to pursue"
  },
  "churn-rate-calculator": {
    slug: "churn-rate-calculator",
    title: "Churn Rate Calculator",
    description: "Calculate customer churn rate and retention metrics"
  },
  "ltv-calculator": {
    slug: "ltv-calculator",
    title: "Customer Lifetime Value Calculator",
    description: "Calculate LTV and customer profitability"
  },
  "cac-calculator": {
    slug: "cac-calculator",
    title: "Customer Acquisition Cost Calculator",
    description: "Calculate how much it costs to acquire each customer"
  },
  "ltv-cac-calculator": {
    slug: "ltv-cac-calculator",
    title: "LTV:CAC Ratio Calculator",
    description: "Measure customer acquisition efficiency"
  },
  "leverage-margin-calculator": {
    slug: "leverage-margin-calculator",
    title: "Leverage Calculator",
    description: "Free leverage, margin, and position size calculator for trading"
  },
  "position-size-calculator": {
    slug: "position-size-calculator",
    title: "Position Size Calculator",
    description: "Calculate optimal position size based on risk tolerance"
  },
  "risk-reward-ratio-calculator": {
    slug: "risk-reward-ratio-calculator",
    title: "Risk/Reward Ratio Calculator",
    description: "Calculate risk/reward ratio for trades"
  },
  "forex-position-size-calculator": {
    slug: "forex-position-size-calculator",
    title: "Forex Position Size Calculator",
    description: "Calculate lot size for forex trading"
  },
  "risk-per-trade-calculator": {
    slug: "risk-per-trade-calculator",
    title: "Risk Per Trade Calculator",
    description: "Calculate how much to risk per trade"
  },
  "countdown-timer-generator": {
    slug: "countdown-timer-generator",
    title: "Countdown Timer Generator",
    description: "Free countdown timer generator for websites—shareable link and embed snippet"
  },
  "christmas-countdown": {
    slug: "christmas-countdown",
    title: "Christmas Countdown",
    description: "Live countdown to Christmas Day"
  },
  "new-year-countdown": {
    slug: "new-year-countdown",
    title: "New Year Countdown",
    description: "Live countdown to the new year"
  },
  "working-days-countdown": {
    slug: "working-days-countdown",
    title: "Working Days Countdown",
    description: "Count business days until a target date"
  },
  "time-calculator": {
    slug: "time-calculator",
    title: "Time Calculator",
    description: "Free time duration / time period calculator—add and subtract hours and minutes"
  },
  "timezone-meeting-planner": {
    slug: "timezone-meeting-planner",
    title: "Time Zone Meeting Planner",
    description: "Find overlapping meeting hours across time zones"
  },
  "timezone-overlap-checker": {
    slug: "timezone-overlap-checker",
    title: "Timezone Overlap Checker",
    description: "Compare time zones to spot workable overlap windows"
  },
  "work-hours-calculator": {
    slug: "work-hours-calculator",
    title: "Work Hours Calculator",
    description: "Calculate total work hours for payroll or timesheets"
  },
  "hourly-to-salary": {
    slug: "hourly-to-salary",
    title: "Hourly to Salary Calculator",
    description: "Convert hourly pay to annual salary (and back)"
  },
  share: {
    slug: "share",
    title: "Share Files Securely",
    description: "Send files with a room code—no signup"
  },
  "secret-santa-generator": {
    slug: "secret-santa-generator",
    title: "Secret Santa Generator",
    description: "Create Secret Santa assignments online"
  },
  "team-shuffler": {
    slug: "team-shuffler",
    title: "Team Shuffler",
    description: "Free random team generator—split a name list into fair groups"
  },
  "meeting-agenda-builder": {
    slug: "meeting-agenda-builder",
    title: "Meeting Agenda Builder",
    description: "Structure workshops, breakouts, and meeting agendas"
  },
  "poll-option-balancer": {
    slug: "poll-option-balancer",
    title: "Poll Option Balancer",
    description: "Balance poll choices when a group needs to vote"
  },
  "black-friday-discount-calculator": {
    slug: "black-friday-discount-calculator",
    title: "Black Friday Discount Calculator",
    description: "Calculate percentage off and final price"
  },
  "2027-calendar": {
    slug: "2027-calendar",
    title: "2027 Calendar",
    description: "Full year calendar for planning"
  },
  "habit-streak-tracker": {
    slug: "habit-streak-tracker",
    title: "Habit Streak Tracker",
    description: "Free habit streak tracker—see current streak from start and last completed dates"
  },
  "goal-progress-tracker": {
    slug: "goal-progress-tracker",
    title: "Goal Progress Tracker",
    description: "Track numeric goal progress with a simple percentage bar"
  },
  "habit-chain-calendar": {
    slug: "habit-chain-calendar",
    title: "Habit Chain Calendar",
    description: "Mark daily habit completions on a calendar chain"
  },
  "goal-breakdown-planner": {
    slug: "goal-breakdown-planner",
    title: "Goal Breakdown Planner",
    description: "Convert a big goal into milestones, tasks, and a practical sequence"
  },
  "daily-planner": {
    slug: "daily-planner",
    title: "Daily Planner",
    description: "Create a simple day plan from your priorities"
  },
  "daily-time-block-planner": {
    slug: "daily-time-block-planner",
    title: "Daily Time Block Planner",
    description: "Plan your day with labeled start and end time blocks"
  },
  "weekly-calendar-notes": {
    slug: "weekly-calendar-notes",
    title: "Weekly Calendar Notes",
    description: "Keep planning notes for each day of the week"
  },
};

export async function getPublishedPosts(page = 1, pageSize = 12): Promise<{
  posts: BlogPost[];
  totalPages: number;
  totalPosts: number;
}> {
  try {
    const skip = (page - 1) * pageSize;

    const [posts, totalPosts] = await Promise.all([
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        skip,
        take: pageSize,
      }),
      prisma.blogPost.count({
        where: { status: "PUBLISHED" },
      }),
    ]);

    return {
      posts,
      totalPages: Math.ceil(totalPosts / pageSize),
      totalPosts,
    };
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    // Return empty state if table doesn't exist yet
    return {
      posts: [],
      totalPages: 0,
      totalPosts: 0,
    };
  }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    return await prisma.blogPost.findUnique({
      where: { slug, status: "PUBLISHED" },
    });
  } catch (error) {
    console.error("Error fetching blog post:", error);
    // Return a server error for database failures so crawlers retry instead of
    // treating a temporary outage as a deleted article (404).
    throw error;
  }
}

export async function getAllPostSlugs(): Promise<string[]> {
  try {
    const posts = await prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true },
    });
    return posts.map((p) => p.slug);
  } catch (error) {
    console.error("Error fetching blog post slugs:", error);
    return [];
  }
}

export type RelatedGuide = {
  slug: string;
  title: string;
  metaDescription: string | null;
  category: string | null;
};

/** Other published posts for internal linking (same category first, then newest). */
export async function getRelatedGuides(
  slug: string,
  category: string | null,
  limit = 5
): Promise<RelatedGuide[]> {
  try {
    const select = {
      slug: true,
      title: true,
      metaDescription: true,
      category: true,
    } as const;

    const sameCategory = category
      ? await prisma.blogPost.findMany({
          where: {
            status: "PUBLISHED",
            category,
            NOT: { slug },
          },
          orderBy: { publishedAt: "desc" },
          take: limit,
          select,
        })
      : [];

    if (sameCategory.length >= limit) {
      return sameCategory.slice(0, limit);
    }

    const exclude = new Set([slug, ...sameCategory.map((p) => p.slug)]);
    const fillers = await prisma.blogPost.findMany({
      where: {
        status: "PUBLISHED",
        NOT: { slug: { in: Array.from(exclude) } },
      },
      orderBy: { publishedAt: "desc" },
      take: limit - sameCategory.length,
      select,
    });

    return [...sameCategory, ...fillers];
  } catch (error) {
    console.error("Error fetching related guides:", error);
    return [];
  }
}

export function parseRelatedTools(relatedToolsString: string | null): RelatedTool[] {
  if (!relatedToolsString) return [];
  
  const slugs = relatedToolsString.split(",").map((s) => s.trim()).filter(Boolean);
  return slugs
    .map((slug) => TOOL_MAP[slug])
    .filter((tool): tool is RelatedTool => tool !== undefined);
}

/**
 * Blog pages already render `<h1>{post.title}</h1>`. Seed markdown often starts with
 * the same title as `# …`, which produced a second (duplicate) H1 in the HTML.
 * Strip a leading ATX H1 so the article body starts at H2+.
 */
export function stripLeadingMarkdownH1(content: string): string {
  return content.replace(/^#[ \t]+[^\n]*\n+/, "");
}

export function generateBlogPostMetadata(post: BlogPost): Metadata {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const title = post.title; // Root layout adds "| eProd" suffix
  const description = post.metaDescription || post.title;

  return {
    title,
    description,
    keywords: post.keywords || undefined,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateBlogPostJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": ["Article", "BlogPosting"],
    headline: post.title,
    description: post.metaDescription || post.title,
    image: post.coverImage || undefined,
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };
}

export function generateBreadcrumbJsonLd(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };
}

export type FaqItem = { q: string; a: string };

/**
 * Extract FAQ Q&A pairs from markdown using the ## FAQ / ### Question pattern
 * used by eProd guides. Answers may contain markdown links; strip to plain text
 * for FAQPage JSON-LD.
 */
export function extractFaqFromMarkdown(content: string): FaqItem[] {
  // Accept "## FAQ" or "## Frequently Asked Questions" (both used in guides)
  const start = content.search(/^## (?:FAQ|Frequently Asked Questions)\s*$/m);
  if (start < 0) return [];

  const afterHeading = content.indexOf("\n", start);
  if (afterHeading < 0) return [];

  const rest = content.slice(afterHeading + 1);
  const nextH2 = rest.search(/^## /m);
  let section = nextH2 >= 0 ? rest.slice(0, nextH2) : rest;
  section = section.replace(/\n---\s*$/m, "").trim();
  if (!section) return [];

  const items: FaqItem[] = [];
  const parts = section.split(/^### /m).slice(1);

  for (const part of parts) {
    const nl = part.indexOf("\n");
    if (nl < 0) continue;
    const q = part.slice(0, nl).trim();
    let a = part.slice(nl + 1).trim();
    a = a.replace(/\n+$/, "").trim();
    if (!q || !a) continue;
    // Plain text for schema: strip markdown links/emphasis
    const plain = a
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`#]+/g, "")
      .replace(/\n+/g, " ")
      .trim();
    if (plain) items.push({ q, a: plain });
  }

  return items;
}

export function generateFaqPageJsonLd(items: FaqItem[]) {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
