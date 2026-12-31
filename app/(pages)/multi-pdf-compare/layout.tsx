import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Multi-PDF Compare";
const toolDescription = "Free Multi-PDF Compare: Compare multiple PDF files. Free Multi-PDF Compare in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/multi-pdf-compare";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "multi pdf compare differences similarities",
    "multi pdf compare",
    "multi-pdf compare",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function MultiPdfCompareLayout({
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
