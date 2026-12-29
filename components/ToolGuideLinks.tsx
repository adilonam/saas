import { getGuidesForTool } from "@/lib/tool-guide-links";

type ToolGuideLinksProps = {
  /** Tool path with or without leading slash, e.g. "time-calculator" */
  toolPath: string;
  className?: string;
  /** Optional accent class for links (defaults to blue). */
  linkClassName?: string;
};

/**
 * Server-rendered (and client-hydratable) crawl links from a tool page to matching guides.
 * Uses plain <a href> so Google sees the anchors in the initial HTML even on "use client" pages.
 */
export default function ToolGuideLinks({
  toolPath,
  className = "",
  linkClassName = "text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300",
}: ToolGuideLinksProps) {
  const guides = getGuidesForTool(toolPath);
  if (guides.length === 0) return null;

  return (
    <aside
      className={`mb-8 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/40 px-4 py-4 ${className}`}
      aria-label={guides.length === 1 ? "Related guide" : "Related guides"}
    >
      <h2 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white mb-1">
        {guides.length === 1 ? "Related guide" : "Related guides"}
      </h2>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        Step-by-step how-tos with worked examples for this free tool—no signup.
      </p>
      <ul className="space-y-2 text-sm">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <a href={`/blog/${guide.slug}`} className={linkClassName}>
              {guide.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
