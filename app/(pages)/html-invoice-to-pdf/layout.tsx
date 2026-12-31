import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "HTML Invoice to PDF";
const toolDescription = "Free HTML Invoice to PDF: Create PDF invoices from HTML. Free HTML Invoice to PDF in your browser on eProd. No signup or install required Works on mobile.";
const toolPath = "/html-invoice-to-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "html invoice to pdf invoice generator",
    "html invoice to pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function HtmlInvoiceToPdfLayout({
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
