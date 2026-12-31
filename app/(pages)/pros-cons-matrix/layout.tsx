import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Pros / cons matrix";
const toolDescription = "Free Pros / cons matrix on eProd. Weight criteria and score each option 0\u201310. Weighted averages surface a ranked choice. Runs in your browser with no signup.";
const toolPath = "/pros-cons-matrix";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pros cons weighted criteria matrix decision comparison",
    "pros cons matrix",
    "pros / cons matrix",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ProsConsMatrixLayout({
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
