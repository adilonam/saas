import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Sentence Rewriter";
const toolDescription = "Improve clarity and flow; optionally steer tone without changing the underlying meaning. Free Sentence Rewriter on eProd\u2014no signup required.";
const toolPath = "/sentence-rewriter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "rewrite sentence paraphrase tone clarity",
    "sentence rewriter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SentenceRewriterLayout({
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
