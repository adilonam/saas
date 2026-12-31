import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF to Markdown";
const toolDescription = "Free PDF to Markdown: Convert PDF to Markdown. Free PDF to Markdown in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/pdf-to-markdown";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf to markdown ocr text convert markdown",
    "pdf to markdown",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfToMarkdownLayout({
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
