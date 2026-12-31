import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "SQL Formatter";
const toolDescription = "Free SQL formatter online. Pretty-print SQL for MySQL, Postgres, and similar dialects in your browser on eProd. No signup or install required.";
const toolPath = "/sql-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "sql format pretty print dialect mysql postgres",
    "sql formatter",
    "free online tool",
    "no signup"
  ],
  category: "Developer",
});

export default function SqlFormatterLayout({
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
