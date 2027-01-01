/**
 * Maps tool page paths to matching blog guides for crawlable internal links.
 * Titles should match (or closely match) the published BlogPost title.
 */
export type ToolGuideLink = {
  slug: string;
  title: string;
};

/** Key = tool path without leading slash (e.g. "time-calculator"). */
export const TOOL_GUIDE_LINKS: Record<string, ToolGuideLink[]> = {
  "leverage-margin-calculator": [
    {
      slug: "how-to-calculate-leverage-in-trading",
      title: "How to Calculate Leverage in Trading (Formula, Margin & Examples)",
    },
    {
      slug: "leverage-ratio-stocks-forex-crypto",
      title: "Stock vs Forex vs Crypto Leverage: How to Calculate Leverage Ratio, Margin and Position Size",
    },
  ],
  "countdown-timer-generator": [
    {
      slug: "how-to-create-a-countdown-timer",
      title: "How to Create a Countdown Timer (for a Website, Event or Launch)",
    },
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
    {
      slug: "christmas-countdown-timer",
      title: "Christmas Countdown: Track Days Until Christmas",
    },
    {
      slug: "new-year-countdown-timer",
      title: "New Year Countdown: Track Time Until the New Year",
    },
  ],
  "linkedin-headline-combiner": [
    {
      slug: "how-to-write-a-linkedin-headline",
      title: "How to Write a LinkedIn Headline (Formulas + Examples)",
    },
  ],
  "time-calculator": [
    {
      slug: "how-to-calculate-project-duration",
      title:
        "How to Calculate Project Duration: Calendar Days vs Business Days (Free Calculator)",
    },
    {
      slug: "how-to-calculate-elapsed-time",
      title:
        "How to Calculate Elapsed Time: Hours, Minutes, and Days (Free Calculator)",
    },
    {
      slug: "how-to-calculate-duration-between-dates",
      title: "How to Calculate the Duration Between Two Dates and Times",
    },
    {
      slug: "how-to-add-and-subtract-time",
      title: "How to Add and Subtract Time (Hours and Minutes)",
    },
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
    {
      slug: "how-to-calculate-work-hours",
      title: "How to Calculate Work Hours (Start Time, End Time, Breaks and Overtime)",
    },
  ],
  "working-days-countdown": [
    {
      slug: "how-to-calculate-project-duration",
      title:
        "How to Calculate Project Duration: Calendar Days vs Business Days (Free Calculator)",
    },
    {
      slug: "how-to-calculate-duration-between-dates",
      title: "How to Calculate the Duration Between Two Dates and Times",
    },
  ],
  share: [
    {
      slug: "how-to-send-files-without-signing-up",
      title: "How to Send Files Between Devices Without Signing Up",
    },
  ],
  "work-hours-calculator": [
    {
      slug: "how-to-calculate-work-hours",
      title: "How to Calculate Work Hours (Start Time, End Time, Breaks and Overtime)",
    },
    {
      slug: "how-to-calculate-project-duration",
      title:
        "How to Calculate Project Duration: Calendar Days vs Business Days (Free Calculator)",
    },
    {
      slug: "how-to-add-and-subtract-time",
      title: "How to Add and Subtract Time (Hours and Minutes)",
    },
  ],
  "ai-resume-bullet": [
    {
      slug: "how-to-write-resume-bullet-points",
      title: "How to Write Resume Bullet Points (Formula + Examples)",
    },
    {
      slug: "how-to-write-a-linkedin-headline",
      title: "How to Write a LinkedIn Headline (Formulas + Examples)",
    },
  ],
  "churn-rate-calculator": [
    {
      slug: "how-to-calculate-churn-rate",
      title: "How to Calculate Churn Rate: Formula, Examples & Free Calculator",
    },
    {
      slug: "how-to-calculate-customer-retention-rate",
      title: "How to Calculate Customer Retention Rate (and How It Relates to Churn)",
    },
  ],
  "roi-calculator": [
    {
      slug: "how-to-calculate-roi",
      title:
        "How to Calculate ROI (Return on Investment): Formula, Examples and a Free Calculator",
    },
    {
      slug: "how-to-calculate-churn-rate",
      title: "How to Calculate Churn Rate: Formula, Examples & Free Calculator",
    },
    {
      slug: "how-to-calculate-pwin-for-bids-and-proposals",
      title: "How to Calculate pWin (Probability of Win) for Bids and Proposals",
    },
  ],
  "ad-roi-calculator": [
    {
      slug: "how-to-calculate-roi",
      title:
        "How to Calculate ROI (Return on Investment): Formula, Examples and a Free Calculator",
    },
  ],
  "profit-margin-calculator": [
    {
      slug: "how-to-calculate-roi",
      title:
        "How to Calculate ROI (Return on Investment): Formula, Examples and a Free Calculator",
    },
  ],
  "breakeven-calculator": [
    {
      slug: "how-to-calculate-roi",
      title:
        "How to Calculate ROI (Return on Investment): Formula, Examples and a Free Calculator",
    },
  ],
  "win-probability-calculator": [
    {
      slug: "how-to-calculate-pwin-for-bids-and-proposals",
      title: "How to Calculate pWin (Probability of Win) for Bids and Proposals",
    },
  ],
  "timezone-meeting-planner": [
    {
      slug: "how-to-schedule-meetings-across-time-zones",
      title: "How to Schedule Meetings Across Time Zones",
    },
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
  ],
  "ai-email-subject-line": [
    {
      slug: "how-to-write-email-subject-lines",
      title: "How to Write Email Subject Lines That Get Opened (With a Free AI Generator)",
    },
    {
      slug: "how-to-write-a-cold-outreach-email",
      title: "How to Write a Cold Outreach Email (Frameworks, Examples & Checklist)",
    },
  ],
  "ai-cold-outreach": [
    {
      slug: "how-to-write-a-cold-outreach-email",
      title: "How to Write a Cold Outreach Email (Frameworks, Examples & Checklist)",
    },
    {
      slug: "how-to-write-email-subject-lines",
      title: "How to Write Email Subject Lines That Get Opened (With a Free AI Generator)",
    },
  ],
  "pdf-to-image": [
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
    {
      slug: "how-to-compress-a-pdf-online",
      title: "How to Compress a PDF Online Without Losing Quality (Free, No Sign-Up)",
    },
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
    {
      slug: "how-to-sign-pdf-documents",
      title: "How to Sign PDF Documents Online (Free & Secure)",
    },
  ],
  "pdf-to-word": [
    {
      slug: "how-to-compress-a-pdf-online",
      title: "How to Compress a PDF Online Without Losing Quality (Free, No Sign-Up)",
    },
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
  ],
  "summarize-pdf": [
    {
      slug: "how-to-compress-a-pdf-online",
      title: "How to Compress a PDF Online Without Losing Quality (Free, No Sign-Up)",
    },
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
  ],
  "generate-pdf": [
    {
      slug: "how-to-compress-a-pdf-online",
      title: "How to Compress a PDF Online Without Losing Quality (Free, No Sign-Up)",
    },
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
  ],
  "compress-pdf": [
    {
      slug: "how-to-compress-a-pdf-online",
      title: "How to Compress a PDF Online Without Losing Quality (Free, No Sign-Up)",
    },
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
  ],
  "job-application-tracker": [
    {
      slug: "how-to-write-resume-bullet-points",
      title: "How to Write Resume Bullet Points (Formula + Examples)",
    },
    {
      slug: "how-to-write-a-linkedin-headline",
      title: "How to Write a LinkedIn Headline (Formulas + Examples)",
    },
  ],
  "zip-create": [
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
    {
      slug: "how-to-send-files-without-signing-up",
      title: "How to Send Files Between Devices Without Signing Up",
    },
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
  ],
  "merge-pdf": [
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
    {
      slug: "how-to-compress-a-pdf-online",
      title: "How to Compress a PDF Online Without Losing Quality (Free, No Sign-Up)",
    },
    {
      slug: "how-to-convert-pdf-to-image",
      title: "How to Convert PDF to Image (PNG & JPG) Online for Free",
    },
    {
      slug: "how-to-sign-pdf-documents",
      title: "How to Sign PDF Documents Online (Free & Secure)",
    },
  ],
  "primary-text-generator-meta": [
    {
      slug: "how-to-write-email-subject-lines",
      title: "How to Write Email Subject Lines That Get Opened (With a Free AI Generator)",
    },
    {
      slug: "ai-writing-tools-guide",
      title: "AI Writing Tools Guide: Boost Productivity in 2026",
    },
  ],
  "api-response-formatter": [
    {
      slug: "productivity-tools-guide",
      title: "Free Online Productivity Tools: Complete Guide for 2026",
    },
  ],
  "barcode-generator": [
    {
      slug: "productivity-tools-guide",
      title: "Free Online Productivity Tools: Complete Guide for 2026",
    },
    {
      slug: "how-to-send-files-without-signing-up",
      title: "How to Send Files Between Devices Without Signing Up",
    },
  ],
  "youtube-title-length-checker": [
    {
      slug: "youtube-title-length-guide",
      title: "YouTube Title Length: Complete Guide for 2026",
    },
  ],
  "habit-streak-tracker": [
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
    {
      slug: "how-to-track-a-habit-streak",
      title: "How to Track a Habit Streak (and Actually Keep It Going)",
    },
  ],
  "goal-progress-tracker": [
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
    {
      slug: "how-to-track-a-habit-streak",
      title: "How to Track a Habit Streak (and Actually Keep It Going)",
    },
  ],
  "goal-breakdown-planner": [
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
  ],
  "habit-chain-calendar": [
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
    {
      slug: "how-to-track-a-habit-streak",
      title: "How to Track a Habit Streak (and Actually Keep It Going)",
    },
  ],
  "daily-time-block-planner": [
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
  ],
  "weekly-calendar-notes": [
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
  ],
  "daily-planner": [
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
  ],
  "new-year-countdown": [
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
    {
      slug: "new-year-countdown-timer",
      title: "New Year Countdown: Track Time Until the New Year",
    },
  ],
  "2027-calendar": [
    {
      slug: "how-to-calculate-project-duration",
      title:
        "How to Calculate Project Duration: Calendar Days vs Business Days (Free Calculator)",
    },
    {
      slug: "how-to-plan-your-week-time-blocking",
      title:
        "How to Plan 2027: Weekly Planning and Time-Blocking with Free Tools",
    },
    {
      slug: "how-to-set-new-years-resolutions",
      title:
        "How to Set New Year's Resolutions You'll Actually Keep (2027 Goal Planning Guide)",
    },
    {
      slug: "2027-calendar-guide",
      title: "2027 Calendar: Full Year View with Holidays",
    },
  ],
  "team-shuffler": [
    {
      slug: "how-to-split-a-group-into-random-teams",
      title: "How to Split a Group into Random Teams (Fair, Fast, Free)",
    },
  ],
  "age-calculator": [
    {
      slug: "calculate-age-accurately",
      title: "How to Calculate Age Accurately (Days, Months & Years)",
    },
    {
      slug: "how-to-calculate-duration-between-dates",
      title: "How to Calculate the Duration Between Two Dates and Times",
    },
  ],
  "sign-pdf": [
    {
      slug: "how-to-sign-pdf-documents",
      title: "How to Sign PDF Documents Online (Free & Secure)",
    },
    {
      slug: "merge-pdf-files-guide",
      title: "How to Merge PDF Files: Complete Guide (Free Methods)",
    },
  ],
};

export function getGuidesForTool(toolPath: string): ToolGuideLink[] {
  const key = toolPath.replace(/^\//, "");
  return TOOL_GUIDE_LINKS[key] ?? [];
}
