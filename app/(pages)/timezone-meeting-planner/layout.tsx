import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Time Zone Meeting Planner – Schedule Across Time Zones";
const toolDescription =
  "Free time zone meeting planner to schedule meetings across time zones. Convert one meeting time into every participant’s local clock—timezone scheduling tool, no signup.";
const toolPath = "/timezone-meeting-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "time zone meeting planner",
    "timezone meeting planner",
    "timezone scheduling tool",
    "meeting planner time zones",
    "international meeting scheduler",
    "schedule meeting across time zones",
    "schedule meeting different time zones",
    "best time for meeting across time zones",
    "meeting time zone converter",
    "world meeting planner",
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
