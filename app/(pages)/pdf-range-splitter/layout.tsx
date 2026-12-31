import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Page Range Splitter";
const toolDescription = "Free PDF Page Range Splitter: Split PDF by page ranges. Free PDF Page Range Splitter in your browser on eProd. No signup or install required.";
const toolPath = "/pdf-range-splitter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf page range splitter extract pages",
    "pdf range splitter",
    "pdf page range splitter",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfRangeSplitterLayout({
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
