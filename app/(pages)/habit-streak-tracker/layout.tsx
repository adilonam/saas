import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Habit Streak Tracker – Free Online Streak Tracking";
const toolDescription =
  "Free habit streak tracker online. Enter your habit start date and last completed day to see your current streak—no signup, private in your browser.";
const toolPath = "/habit-streak-tracker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "habit streak tracker",
    "streak tracking",
    "how to track habits",
    "habit tracker online free",
    "habit streak",
    "daily habit tracker",
    "streak counter",
    "free habit tracker",
  ],
  category: "Productivity",
});

export default function HabitStreakTrackerLayout({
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
