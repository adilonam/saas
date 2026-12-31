import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PEM prettifier";
const toolDescription = "Normalize certificate and key blocks: trim headers, wrap Base64 at\n              64 columns. Free PEM prettifier on eProd\u2014no signup required.";
const toolPath = "/pem-prettifier";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pem certificate prettify format base64 wrap x509",
    "pem prettifier",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function PemPrettifierLayout({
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
