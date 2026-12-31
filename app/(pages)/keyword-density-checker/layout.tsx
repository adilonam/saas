import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Keyword Density Checker";
const toolDescription = "Free Keyword Density Checker on eProd. Count how often a keyword appears relative to total words (phrase-aware). Runs in your browser with no signup.";
const toolPath = "/keyword-density-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "keyword density seo content frequency",
    "keyword density checker",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function KeywordDensityCheckerLayout({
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
