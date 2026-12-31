import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Regex Generator";
const toolDescription = "Free Regex Generator: Generate regex patterns. Free Regex Generator in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/regex-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "regex generator pattern from english",
    "regex generator",
    "free online tool",
    "no signup"
  ],
  category: "Developer",
});

export default function RegexGeneratorLayout({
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
