import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF OCR + Translate";
const toolDescription = "Free PDF OCR + Translate: OCR and translate PDF. Free PDF OCR + Translate in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/pdf-ocr-translate";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf ocr translate text extraction translation",
    "pdf ocr translate",
    "pdf ocr + translate",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfOcrTranslateLayout({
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
