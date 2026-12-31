import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Text Case Converter";
const toolDescription = "Convert text to UPPER, lower, Title Case, or sentence case instantly. Free Text Case Converter online at eProd\u2014no signup or install required.";
const toolPath = "/text-case-converter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "case converter uppercase lowercase title sentence",
    "text case converter",
    "free online tool",
    "no signup"
  ],
  category: "Text",
});

export default function TextCaseConverterLayout({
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
