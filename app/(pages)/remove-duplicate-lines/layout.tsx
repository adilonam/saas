import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Remove Duplicate Lines";
const toolDescription = "Remove repeated lines from text while keeping first occurrence order. Free Remove Duplicate Lines online at eProd\u2014no signup or install required.";
const toolPath = "/remove-duplicate-lines";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "duplicate lines dedupe unique rows text",
    "remove duplicate lines",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function RemoveDuplicateLinesLayout({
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
