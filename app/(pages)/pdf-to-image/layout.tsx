import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF to Image Converter – Convert PDF to PNG Online Free";
const toolDescription =
  "Free PDF to image converter. Convert PDF pages to PNG images in your browser—no signup, no upload to our servers for the conversion step.";
const toolPath = "/pdf-to-image";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "PDF to image converter",
    "convert PDF to PNG",
    "convert PDF to JPG online free",
    "PDF to PNG online",
    "PDF page to image",
    "free PDF to image",
    "browser PDF converter",
  ],
  category: "PDF Tools",
});

export default function PDFToImageLayout({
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
