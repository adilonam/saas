import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Split PDF";
const toolDescription = "Free Split PDF: Split PDF into separate files. Free Split PDF in your browser on eProd. No account needed. No signup or install required Runs entirely in.";
const toolPath = "/split-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "split pdf pages extract page range zip",
    "split pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function SplitPdfLayout({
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
