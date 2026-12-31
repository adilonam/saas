import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Regex Tester";
const toolDescription = "Free online regex tester. Test regular expressions against sample text, review matches, and debug patterns. No signup on eProd. Free forever.";
const toolPath = "/regex-tester";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "regex regular expression test match online",
    "regex tester",
    "free online tool",
    "no signup"
  ],
  category: "Developer",
});

export default function RegexTesterLayout({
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
