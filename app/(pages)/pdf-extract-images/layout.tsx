import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Extract PDF Images";
const toolDescription = "Free Extract PDF Images: Extract all images from PDF. Free Extract PDF Images in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/pdf-extract-images";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "extract pdf images embedded png zip",
    "pdf extract images",
    "extract pdf images",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfExtractImagesLayout({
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
