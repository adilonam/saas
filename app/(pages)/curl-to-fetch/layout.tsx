import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "cURL to snippets";
const toolDescription = "Turn a typical curl command into fetch, TypeScript fetch, axios, or\n              Python requests. Free cURL to snippets on eProd\u2014no signup required.";
const toolPath = "/curl-to-fetch";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "curl fetch axios python requests convert snippet http",
    "curl to fetch",
    "curl to snippets",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function CurlToFetchLayout({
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
