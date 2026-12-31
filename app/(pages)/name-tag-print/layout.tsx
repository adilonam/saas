import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Name Tag Print Layout";
const toolDescription = "Free Name Tag Print Layout on eProd. Simple two-column cards for table tents or badges \u2014 preview here, then print. Runs in your browser with no signup.";
const toolPath = "/name-tag-print";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "name tag table tent print badge event",
    "name tag print",
    "name tag print layout",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function NameTagPrintLayout({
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
