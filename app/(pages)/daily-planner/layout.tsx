import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Daily Planner Generator \u2013 Free Day Planner";
const toolDescription = "Free daily planner generator. Create a simple day plan from your priorities, organize your tasks, and schedule your daily habits. No signup needed.";
const toolPath = "/daily-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: ["daily planner", "daily planner generator", "day planner"],
  category: "Productivity",
});

export default function DailyPlannerLayout({ children }: { children: React.ReactNode }) {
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
