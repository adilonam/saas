import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Metadata Inspector + JSON Export";
const toolDescription = "Free PDF Metadata Inspector + JSON Export: View PDF metadata. Free PDF Metadata Inspector + JSON Export in your browser on eProd. No account needed.";
const toolPath = "/pdf-metadata-inspector";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf metadata inspector json export title author producer",
    "pdf metadata inspector",
    "pdf metadata inspector + json export",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfMetadataInspectorLayout({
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
