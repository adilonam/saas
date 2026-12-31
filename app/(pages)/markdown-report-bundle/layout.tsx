import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Markdown Report Packager";
const toolDescription = "Split reports with `---`, convert each Markdown block to PDF, and download one ZIP bundle. Free Markdown Report Packager on eProd\u2014no signup required.";
const toolPath = "/markdown-report-bundle";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "markdown report packager bundle pdf zip create",
    "markdown report bundle",
    "markdown report packager",
    "free online tool",
    "no signup"
  ],
  category: "File Tools",
});

export default function MarkdownReportBundleLayout({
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
