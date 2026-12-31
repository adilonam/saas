import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meeting Agenda Timer";
const toolDescription = "Free Meeting Agenda Timer on eProd. Per-topic minutes with a simple countdown. Runs in your browser with no signup. Free on eProd, no signup required.";
const toolPath = "/meeting-agenda-timer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meeting agenda timer countdown per topic minutes",
    "meeting agenda timer",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function MeetingAgendaTimerLayout({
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
