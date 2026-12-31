import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "CSV to JSON";
const toolDescription = "Free CSV to JSON: Convert CSV to JSON. Use it in your browser on eProd with no signup or install. Free CSV to JSON on eProd\u2014runs in your browser with no signup.";
const toolPath = "/csv-to-json";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "csv to json convert rows delimiter",
    "csv to json",
    "free online tool",
    "no signup"
  ],
  category: "Data",
});

export default function CsvToJsonLayout({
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
