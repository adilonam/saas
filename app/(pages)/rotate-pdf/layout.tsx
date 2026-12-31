import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Rotate PDF";
const toolDescription = "Free Rotate PDF: Rotate PDF pages. Use it in your browser on eProd with no signup or install. Free Rotate PDF on eProd\u2014runs in your browser with no signup.";
const toolPath = "/rotate-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "rotate pdf rotation pages 90 180 -90 -180",
    "rotate pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function RotatePdfLayout({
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
