import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Cold Email Opener Library";
const toolDescription = "Curated cold email opening lines plus optional AI-generated variants. Free Cold Email Opener Library online at eProd\u2014no signup or install required.";
const toolPath = "/cold-email-opener-library";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "cold email opener intro template outreach sales",
    "cold email opener library",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function ColdEmailOpenerLibraryLayout({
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
