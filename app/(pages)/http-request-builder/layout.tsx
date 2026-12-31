import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "HTTP request builder";
const toolDescription = "Compose method, URL, headers, and body \u2014 then copy as cURL or\n              JavaScript fetch. Free HTTP request builder on eProd\u2014no signup required.";
const toolPath = "/http-request-builder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "http request builder headers body curl copy fetch",
    "http request builder",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function HttpRequestBuilderLayout({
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
