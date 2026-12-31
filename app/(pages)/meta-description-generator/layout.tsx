import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meta Description Generator";
const toolDescription = "Free Meta Description Generator on eProd. From your page title and content summary, get several meta description options within a healthy length. Runs in.";
const toolPath = "/meta-description-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meta description seo serp snippet",
    "meta description generator",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function MetaDescriptionGeneratorLayout({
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
