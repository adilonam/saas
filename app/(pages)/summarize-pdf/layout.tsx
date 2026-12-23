import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Summarize PDF Free Online – AI PDF Summarizer";
const toolDescription =
  "Summarize a PDF online free with AI. Upload one or more PDFs and get clear summaries in your browser—no signup. Free AI PDF summarizer from eProd.";
const toolPath = "/summarize-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "summarize PDF",
    "AI PDF summarizer",
    "summarize PDF free online",
    "PDF summary tool",
    "AI summarize PDF",
    "PDF summarizer online",
    "free PDF summarizer",
  ],
  category: "PDF Tools",
});

export default function SummarizePdfLayout({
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
