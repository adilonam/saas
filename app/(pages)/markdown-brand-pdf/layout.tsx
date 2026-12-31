import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Markdown to Branded PDF";
const toolDescription = "Free Markdown to Branded PDF: Create branded PDFs from Markdown. Free Markdown to Branded PDF in your browser on eProd. No account needed. No signup or.";
const toolPath = "/markdown-brand-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "markdown branded pdf brand report",
    "markdown brand pdf",
    "markdown to branded pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function MarkdownBrandPdfLayout({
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
