import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Goal Breakdown Planner \u2013 Free AI Goal Planner";
const toolDescription = "Free goal breakdown planner. Turn a big goal into milestones, tasks, and a practical sequence of actions for your next project. No signup required.";
const toolPath = "/goal-breakdown-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: ["goal breakdown planner", "break down goals", "goal planning"],
  category: "Productivity",
});

export default function GoalBreakdownPlannerLayout({ children }: { children: React.ReactNode }) {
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
