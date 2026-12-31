import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Keyword \u2192 Blog Outline";
const toolDescription = "Instant heuristic outline from a keyword list, plus optional AI structure (no PDF). Free Keyword \u2192 Blog Outline on eProd\u2014no signup required.";
const toolPath = "/keyword-blog-outline";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "keyword blog outline seo sections scaffold",
    "keyword blog outline",
    "keyword \u2192 blog outline",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function KeywordBlogOutlineLayout({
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
