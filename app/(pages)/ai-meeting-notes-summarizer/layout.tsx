import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "AI Meeting Notes Summarizer";
const toolDescription = "Free AI Meeting Notes Summarizer on eProd. Paste meeting notes or a transcript to get a structured summary with key decisions and action items. Runs in your.";
const toolPath = "/ai-meeting-notes-summarizer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meeting notes summary action items",
    "ai meeting notes summarizer",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function AiMeetingNotesSummarizerLayout({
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
