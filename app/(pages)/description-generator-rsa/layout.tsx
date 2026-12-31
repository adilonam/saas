import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Description Generator Rsa";
const toolDescription = "Free Description Generator Rsa on eProd. Use this online tool in your browser\u2014no signup, no install, no subscription. Free on eProd, no signup required.";
const toolPath = "/description-generator-rsa";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "description generator rsa",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function DescriptionGeneratorRsaLayout({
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
