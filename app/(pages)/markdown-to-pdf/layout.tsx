import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Markdown to PDF";
const toolDescription = "Free Markdown to PDF: Convert Markdown to PDF. Free Markdown to PDF in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/markdown-to-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "markdown to pdf convert render weasyprint",
    "markdown to pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function MarkdownToPdfLayout({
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
