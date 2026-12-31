import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Action Items Extractor";
const toolDescription = "Free PDF Action Items Extractor: Extract action items from PDF. Free PDF Action Items Extractor in your browser on eProd. No account needed. No signup or.";
const toolPath = "/pdf-action-items";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf action items tasks owner due date",
    "pdf action items",
    "pdf action items extractor",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfActionItemsLayout({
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
