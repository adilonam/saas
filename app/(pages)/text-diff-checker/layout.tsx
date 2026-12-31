import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Text Diff Checker";
const toolDescription = "Compare two texts line by line. See added, removed, and unchanged lines. Free Text Diff Checker online at eProd\u2014no signup or install required.";
const toolPath = "/text-diff-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "text diff compare lines difference",
    "text diff checker",
    "free online tool",
    "no signup"
  ],
  category: "Text",
});

export default function TextDiffCheckerLayout({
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
