import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "API Response Formatter – Pretty Print JSON Online";
const toolDescription =
  "Free API response formatter. Pretty-print or minify JSON from API responses in your browser—no signup. Instant format and compact modes for debugging.";
const toolPath = "/api-response-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "API response formatter",
    "JSON formatter",
    "pretty print JSON",
    "minify JSON online",
    "format API response",
    "JSON beautifier",
    "free JSON formatter",
  ],
  category: "Developer Tools",
});

export default function ApiResponseFormatterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "DeveloperApplication",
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
