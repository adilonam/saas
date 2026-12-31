import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "XML Formatter";
const toolDescription = "Free XML Formatter on eProd. Pretty-print XML with indentation (browser DOM parser). Runs in your browser with no signup. Free on eProd, no signup required.";
const toolPath = "/xml-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "xml format pretty print indent",
    "xml formatter",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function XmlFormatterLayout({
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
