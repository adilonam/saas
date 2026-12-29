import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Weekly Calendar Notes – Free Weekly Planner";
const toolDescription =
  "Free weekly planner with a Monday-to-Sunday notes grid. Write each day's priorities for the week you choose. Saved in your browser, no signup needed.";
const toolPath = "/weekly-calendar-notes";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: ["weekly planner", "weekly calendar notes", "free weekly planner online"],
  category: "Productivity",
});

export default function WeeklyCalendarNotesLayout({ children }: { children: React.ReactNode }) {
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
