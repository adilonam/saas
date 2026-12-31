import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Action Item Extractor";
const toolDescription = "Free Action Item Extractor on eProd. Heuristics for checkboxes and TODO lines; optional AI for messy notes. Runs in your browser with no signup.";
const toolPath = "/action-items-extractor";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "action items extractor meeting notes todo checkbox ai",
    "action items extractor",
    "action item extractor",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ActionItemsExtractorLayout({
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
