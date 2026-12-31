import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Conventional commit helper";
const toolDescription = "Build Conventional Commits messages: type, scope, breaking flag, body, and footers. Copy-ready for git. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/conventional-commit-helper";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "conventional commits commit message scope feat fix",
    "conventional commit helper",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ConventionalCommitHelperLayout({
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
