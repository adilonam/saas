import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "UUID Generator";
const toolDescription = "Free UUID and GUID generator. Create random version-4 UUIDs instantly in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/uuid-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "uuid guid v4 random unique identifier",
    "uuid generator",
    "free online tool",
    "no signup"
  ],
  category: "Generator",
});

export default function UuidGeneratorLayout({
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
