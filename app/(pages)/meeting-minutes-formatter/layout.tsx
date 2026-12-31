import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meeting Minutes Formatter";
const toolDescription = "Turn raw meeting notes into structured minutes with summary, decisions, and action items. Free Meeting Minutes Formatter on eProd\u2014no signup required.";
const toolPath = "/meeting-minutes-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meeting minutes formatter notes decisions action items",
    "meeting minutes formatter",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function MeetingMinutesFormatterLayout({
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
