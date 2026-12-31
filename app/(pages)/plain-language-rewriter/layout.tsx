import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Plain Language Rewriter";
const toolDescription = "Free Plain Language Rewriter on eProd. Short sentences, common words, and active voice\u2014while keeping your facts intact. Runs in your browser with no signup.";
const toolPath = "/plain-language-rewriter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "plain language simplify readability clear writing federal",
    "plain language rewriter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function PlainLanguageRewriterLayout({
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
