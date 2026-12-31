import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "XLSX to JSON";
const toolDescription = "Free Excel XLSX to JSON converter. Turn a worksheet into JSON rows in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/xlsx-to-json";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "xlsx excel to json rows worksheet",
    "xlsx to json",
    "free online tool",
    "no signup"
  ],
  category: "Data",
});

export default function XlsxToJsonLayout({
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
