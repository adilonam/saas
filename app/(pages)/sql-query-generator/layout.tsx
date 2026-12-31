import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "SQL Query Generator";
const toolDescription = "Free SQL Query Generator: Generate SQL queries. Free SQL Query Generator in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/sql-query-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "sql natural language query generate schema",
    "sql query generator",
    "free online tool",
    "no signup"
  ],
  category: "Developer",
});

export default function SqlQueryGeneratorLayout({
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
