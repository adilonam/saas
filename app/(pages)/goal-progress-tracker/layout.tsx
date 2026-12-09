import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Goal Progress Tracker – Free Progress Bar Calculator";
const toolDescription =
  "Free goal progress tracker. Enter a target and current value to see percent complete and remaining—savings, distance, reps, and more. No signup.";
const toolPath = "/goal-progress-tracker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "goal progress tracker",
    "progress tracker",
    "goal percentage calculator",
    "progress bar calculator",
    "track goal progress",
    "free goal tracker",
  ],
  category: "Productivity",
});

export default function GoalProgressTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
