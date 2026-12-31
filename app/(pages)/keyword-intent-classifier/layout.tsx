import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Keyword Intent Classifier";
const toolDescription = "Free Keyword Intent Classifier on eProd. Use this online tool in your browser\u2014no signup, no install, no subscription. Free on eProd, no signup required.";
const toolPath = "/keyword-intent-classifier";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "keyword intent classifier",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function KeywordIntentClassifierLayout({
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
