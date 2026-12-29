import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Daily Time Block Planner – Free Time Blocking";
const toolDescription =
  "Free daily time block planner. Add start and end times and a label for each block to build a time-blocked day. Saved in your browser, no signup needed.";
const toolPath = "/daily-time-block-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: ["time block planner", "daily time block planner", "time blocking planner", "free time blocking tool"],
  category: "Productivity",
});

export default function DailyTimeBlockPlannerLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "LifestyleApplication",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
