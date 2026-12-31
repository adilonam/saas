import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Q&A Assistant";
const toolDescription = "Free PDF Q&A Assistant: Ask questions about PDF content. Free PDF Q&A Assistant in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/pdf-qa-assistant";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf qa assistant question answer document ai",
    "pdf qa assistant",
    "pdf q&a assistant",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfQaAssistantLayout({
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
