import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Text Summarizer";
const toolDescription = "Free AI text summarizer. Paste long copy and get a shorter summary in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/text-summarizer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "summarize text ai shorten tl dr",
    "text summarizer",
    "free online tool",
    "no signup"
  ],
  category: "Text",
});

export default function TextSummarizerLayout({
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
