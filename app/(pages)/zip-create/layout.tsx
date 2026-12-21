import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Free Online ZIP Creator – Create ZIP File Online";
const toolDescription =
  "Free online ZIP creator. Create a ZIP file from multiple files in your browser—no signup, no software install. Fast download of your archive.";
const toolPath = "/zip-create";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "free online ZIP creator",
    "create ZIP file online free",
    "ZIP creator online",
    "make ZIP file online",
    "create zip archive",
    "zip files online free",
    "compress files to zip",
  ],
  category: "File Tools",
});

export default function ZipCreateLayout({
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
