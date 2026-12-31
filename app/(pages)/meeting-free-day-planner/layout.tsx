import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meeting-Free Day Planner";
const toolDescription = "See what share of your workweek is in meetings and how many hours stay meeting-free. Free Meeting-Free Day Planner in your browser on eProd.";
const toolPath = "/meeting-free-day-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meeting free calendar deep work meeting percentage week planner",
    "meeting free day planner",
    "meeting-free day planner",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function MeetingFreeDayPlannerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "UtilitiesApplication",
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
