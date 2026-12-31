import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Changelog from commits";
const toolDescription = "Paste conventional commit lines and generate a Markdown changelog grouped by commit type. Free Changelog from commits in your browser on eProd.";
const toolPath = "/changelog-from-commits";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "changelog conventional commits markdown release notes",
    "changelog from commits",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ChangelogFromCommitsLayout({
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
