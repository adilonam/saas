import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Regex plain-English explainer";
const toolDescription = "Describe what a regular expression does in plain language with optional AI and flavor hints. Free Regex plain-English explainer in your browser on eProd.";
const toolPath = "/regex-plain-english";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "regex explain plain english pattern",
    "regex plain english",
    "regex plain-english explainer",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function RegexPlainEnglishLayout({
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
