import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "HTML to PDF";
const toolDescription = "Free HTML to PDF: Convert HTML to PDF. Use it in your browser on eProd with no signup or install. Free HTML to PDF on eProd\u2014runs in your browser with no signup.";
const toolPath = "/html-to-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "html to pdf convert render weasyprint",
    "html to pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function HtmlToPdfLayout({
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
