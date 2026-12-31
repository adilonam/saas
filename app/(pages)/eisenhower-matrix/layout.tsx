import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Eisenhower Matrix";
const toolDescription = "Sort tasks by urgent and important quadrants. Local storage only. Free Eisenhower Matrix online at eProd\u2014no signup or install required. Free on eProd, no.";
const toolPath = "/eisenhower-matrix";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "eisenhower matrix urgent important quadrants tasks",
    "eisenhower matrix",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function EisenhowerMatrixLayout({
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
