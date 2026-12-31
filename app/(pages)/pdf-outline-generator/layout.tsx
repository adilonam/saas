import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Outline Generator";
const toolDescription = "Free PDF Outline Generator: Generate PDF outline/TOC. Free PDF Outline Generator in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/pdf-outline-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf outline headings structure ai",
    "pdf outline generator",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfOutlineGeneratorLayout({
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
