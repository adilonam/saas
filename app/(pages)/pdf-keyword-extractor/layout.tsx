import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Keyword Extractor";
const toolDescription = "Free PDF Keyword Extractor: Extract keywords from PDF. Free PDF Keyword Extractor in your browser on eProd. No signup or install required Works on mobile.";
const toolPath = "/pdf-keyword-extractor";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf keyword extractor ocr keywords ai",
    "pdf keyword extractor",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfKeywordExtractorLayout({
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
