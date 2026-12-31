import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Inclusive Language Linter";
const toolDescription = "Rule-based highlights for common wording pitfalls, plus an optional AI pass for nuance. Free Inclusive Language Linter on eProd\u2014no signup required.";
const toolPath = "/inclusive-language-linter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "inclusive language bias wording accessibility plain respectful",
    "inclusive language linter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function InclusiveLanguageLinterLayout({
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
