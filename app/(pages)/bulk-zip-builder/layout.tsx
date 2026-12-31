import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Batch File Archive Builder";
const toolDescription = "Free Batch File Archive Builder on eProd. Select many files and download one ZIP package. Runs in your browser with no signup. Free on eProd, no signup.";
const toolPath = "/bulk-zip-builder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "batch file archive builder zip create files",
    "bulk zip builder",
    "batch file archive builder",
    "free online tool",
    "no signup"
  ],
  category: "File Tools",
});

export default function BulkZipBuilderLayout({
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
