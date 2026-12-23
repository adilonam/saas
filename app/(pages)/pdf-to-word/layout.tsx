import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF to Word Converter – Free Online Tool";
const toolDescription =
  "Convert PDF to Word online for free. Upload a PDF and download an editable .docx document—no signup. Fast browser-based PDF to Word converter on eProd.";
const toolPath = "/pdf-to-word";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "PDF to Word",
    "PDF to Word converter",
    "convert PDF to Word online free",
    "PDF to DOCX",
    "PDF to Word online",
    "editable Word from PDF",
    "free PDF to Word",
  ],
  category: "PDF Tools",
});

export default function PdfToWordLayout({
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
