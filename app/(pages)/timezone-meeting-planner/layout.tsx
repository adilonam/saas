import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Time Zone Meeting Planner & Scheduler";
const toolDescription =
  "Free time zone, international, global, and executive meeting planner. Convert one meeting time into every participant’s local clock—no signup on eProd.";
const toolPath = "/timezone-meeting-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "time zone meeting planner",
    "time zone meeting scheduler",
    "timezone meeting planner",
    "meeting scheduler time zones",
    "international meeting planner",
    "timezone scheduling tool",
    "meeting planner time zones",
    "time zone meeting scheduler",
    "global meeting planner",
    "executive meeting planner",
    "meeting planner worldwide",
    "world meeting planner",
    "schedule meeting across time zones",
  ],
  category: "Productivity",
});

export default function TimezoneMeetingPlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "BusinessApplication",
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
