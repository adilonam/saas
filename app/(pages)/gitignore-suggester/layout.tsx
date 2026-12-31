import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = ".gitignore by stack";
const toolDescription = "Build a .gitignore from curated stack templates (Node, Next.js, Python, and more). Optional AI suggests extra patterns. Free on eProd, no signup.";
const toolPath = "/gitignore-suggester";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "gitignore stack node nextjs python templates ignore rules",
    "gitignore suggester",
    ".gitignore by stack",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function GitignoreSuggesterLayout({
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
