import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "ZIP Notes Packager";
const toolDescription = "Free ZIP Notes Packager on eProd. Split your notes into text files and bundle them as one ZIP archive. Runs in your browser with no signup. Free on eProd,.";
const toolPath = "/zip-notes-packager";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "zip notes packager notes archive txt files",
    "zip notes packager",
    "free online tool",
    "no signup"
  ],
  category: "File Tools",
});

export default function ZipNotesPackagerLayout({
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
