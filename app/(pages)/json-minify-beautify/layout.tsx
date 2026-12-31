import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "JSON Minify Beautify";
const toolDescription = "Free JSON Minify Beautify: Minify or beautify JSON. Free JSON Minify Beautify in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/json-minify-beautify";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "json minify beautify pretty print compact",
    "json minify beautify",
    "free online tool",
    "no signup"
  ],
  category: "Data",
});

export default function JsonMinifyBeautifyLayout({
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
