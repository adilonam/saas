"use client";

import Link from "next/link";
import { LEGAL_BUSINESS_NAME, SITE_BRAND } from "@/lib/business";

/** Prefer guides Google still marks Unknown / Discovered-not-indexed, plus newest SEO guides. */
const GUIDE_LINKS = [
  {
    href: "/blog/how-to-calculate-project-duration",
    label: "How to calculate project duration",
  },
  {
    href: "/blog/how-to-calculate-roi",
    label: "How to calculate ROI",
  },
  {
    href: "/blog/how-to-plan-your-week-time-blocking",
    label: "How to plan your week with time-blocking",
  },
  {
    href: "/blog/how-to-set-new-years-resolutions",
    label: "How to set New Year's resolutions",
  },
  {
    href: "/blog/how-to-calculate-elapsed-time",
    label: "How to calculate elapsed time",
  },
  {
    href: "/blog/how-to-calculate-duration-between-dates",
    label: "How to calculate duration between dates",
  },
  {
    href: "/blog/how-to-create-a-countdown-timer",
    label: "How to create a countdown timer",
  },
  {
    href: "/blog/how-to-write-resume-bullet-points",
    label: "How to write resume bullet points",
  },
  {
    href: "/blog/how-to-calculate-churn-rate",
    label: "How to calculate churn rate",
  },
  {
    href: "/blog/how-to-calculate-pwin-for-bids-and-proposals",
    label: "How to calculate pWin for bids",
  },
  {
    href: "/blog/how-to-calculate-leverage-in-trading",
    label: "How to calculate leverage in trading",
  },
  {
    href: "/blog/how-to-schedule-meetings-across-time-zones",
    label: "How to schedule meetings across time zones",
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="shrink-0 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8 space-y-6">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Guides</p>
          <nav
            className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
            aria-label="Guides"
          >
            {GUIDE_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-slate-900 dark:hover:text-white hover:underline"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/blog"
              className="font-medium text-slate-900 dark:text-white hover:underline"
            >
              All guides
            </a>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center sm:justify-between gap-3 text-sm text-center sm:text-left border-t border-slate-200 dark:border-slate-800 pt-6">
          <p className="font-medium text-slate-900 dark:text-white">
            &copy; {currentYear} {SITE_BRAND}. All rights reserved.
          </p>
          <nav
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-slate-600 dark:text-slate-400"
            aria-label="Footer"
          >
            <Link
              href="/blog"
              className="hover:text-slate-900 dark:hover:text-white hover:underline"
            >
              Blog &amp; Guides
            </Link>
            <Link
              href="/privacy"
              className="hover:text-slate-900 dark:hover:text-white hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-slate-900 dark:hover:text-white hover:underline"
            >
              Terms and Conditions
            </Link>
            <Link
              href="/legal"
              className="font-semibold text-slate-900 dark:text-white hover:underline"
            >
              {LEGAL_BUSINESS_NAME}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
