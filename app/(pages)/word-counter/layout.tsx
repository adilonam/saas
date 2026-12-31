import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Word Counter";
const toolDescription = "Free word counter. Count words, characters, lines, and paragraphs in pasted text instantly in your browser. No signup on eProd. Free forever.";
const toolPath = "/word-counter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "word counter character count lines paragraphs text",
    "word counter",
    "free online tool",
    "no signup"
  ],
  category: "Text",
});

export default function WordCounterLayout({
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
