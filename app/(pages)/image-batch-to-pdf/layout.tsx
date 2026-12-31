import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Image Batch to PDF";
const toolDescription = "Free Image Batch to PDF: Convert multiple images to PDF. Free Image Batch to PDF in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/image-batch-to-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "image batch to pdf zip create",
    "image batch to pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function ImageBatchToPdfLayout({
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
