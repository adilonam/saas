import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF to Text (OCR Extractor)";
const toolDescription = "Free PDF to Text (OCR Extractor): Extract text from PDF. Free PDF to Text (OCR Extractor) in your browser on eProd. No signup or install required.";
const toolPath = "/pdf-to-text";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf to text ocr extractor pdf text recognition",
    "pdf to text",
    "pdf to text (ocr extractor)",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfToTextLayout({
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
