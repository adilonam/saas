import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "OKR tree writer";
const toolDescription = "Free OKR tree writer on eProd. One objective plus key results, formatted as a clear tree you can paste anywhere. Runs in your browser with no signup.";
const toolPath = "/okr-tree-writer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "okr objective key results tree outline quarterly goals",
    "okr tree writer",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function OkrTreeWriterLayout({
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
