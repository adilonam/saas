import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Template Bio Generator";
const toolDescription = "Free Template Bio Generator on eProd. Fill the fields once; get three ready-to-paste bios (no AI). Plugs in defaults for\n              empty slots. Runs in.";
const toolPath = "/template-bio-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "bio template instagram profile creator fill in",
    "template bio generator",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function TemplateBioGeneratorLayout({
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
