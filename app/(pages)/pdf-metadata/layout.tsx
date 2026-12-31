import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Metadata";
const toolDescription = "Free PDF Metadata: Edit PDF metadata. Use it in your browser on eProd with no signup or install. Free PDF Metadata on eProd\u2014runs in your browser with no signup.";
const toolPath = "/pdf-metadata";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf metadata title producer author page count",
    "pdf metadata",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfMetadataLayout({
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
