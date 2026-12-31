import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "JSON to CSV";
const toolDescription = "Convert JSON (array of objects) to CSV for export or spreadsheets. Paste and convert instantly. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/json-to-csv";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "json csv convert array objects export",
    "json to csv",
    "free online tool",
    "no signup"
  ],
  category: "Data",
});

export default function JsonToCsvLayout({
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
