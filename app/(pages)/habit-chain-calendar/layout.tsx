import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Habit Chain Calendar \u2013 Free Daily Habit Tracker";
const toolDescription = "Free habit chain calendar. Mark the days you complete a habit and keep a running streak in your browser, with no signup or subscription required.";
const toolPath = "/habit-chain-calendar";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: ["habit chain calendar", "habit tracker", "habit streak"],
  category: "Productivity",
});

export default function HabitChainCalendarLayout({ children }: { children: React.ReactNode }) {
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
