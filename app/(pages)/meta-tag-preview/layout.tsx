import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meta Tag Preview";
const toolDescription = "Free Meta Tag Preview on eProd. See how your title and description may look in Google search results. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/meta-tag-preview";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meta tag preview title description serp google seo",
    "meta tag preview",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function MetaTagPreviewLayout({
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
