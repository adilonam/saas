import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "AI Product Description";
const toolDescription = "Enter product name, features, and target audience to get a compelling product description. Free AI Product Description on eProd\u2014no signup required.";
const toolPath = "/ai-product-description";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "product description ecommerce copywriting",
    "ai product description",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function AiProductDescriptionLayout({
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
