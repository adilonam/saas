import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "CSV Cleaner";
const toolDescription = "Free CSV cleaner. Trim cells, remove blank rows, and tidy spreadsheet exports in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/csv-cleaner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "csv cleaner trim blank rows clean data",
    "csv cleaner",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function CsvCleanerLayout({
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
