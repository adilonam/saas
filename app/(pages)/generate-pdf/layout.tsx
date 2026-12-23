import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Free Online PDF Generator – Create PDFs";
const toolDescription =
  "Create PDFs online for free. Describe what you need, generate LaTeX, then compile to a downloadable PDF—no signup. Free online PDF generator on eProd.";
const toolPath = "/generate-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "PDF generator",
    "create PDF online free",
    "free online PDF generator",
    "generate PDF",
    "AI PDF generator",
    "LaTeX to PDF",
    "create PDF from text",
  ],
  category: "PDF Tools",
});

export default function GeneratePdfLayout({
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
