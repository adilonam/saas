import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "UTM Builder";
const toolDescription = "Free UTM campaign URL builder. Add source, medium, campaign, and content parameters to any link on eProd. No signup or install required Works on mobile and.";
const toolPath = "/utm-builder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "utm campaign url builder tracking analytics",
    "utm builder",
    "free online tool",
    "no signup"
  ],
  category: "Marketing",
});

export default function UtmBuilderLayout({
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
