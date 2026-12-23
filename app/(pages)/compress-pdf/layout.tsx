import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Compress PDF Online – Reduce PDF File Size";
const toolDescription =
  "Compress PDF files online free. Shrink large PDFs with quality presets and download the optimized file instantly—no signup. Free Compress PDF on eProd.";
const toolPath = "/compress-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "compress PDF",
    "compress PDF online",
    "reduce PDF file size",
    "shrink PDF",
    "PDF compressor free",
    "compress PDF without losing quality",
    "free PDF compressor",
  ],
  category: "PDF Tools",
});

export default function CompressPDFLayout({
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
