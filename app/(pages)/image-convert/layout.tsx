import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Image Convert Tool";
const toolDescription = "Free Image Convert Tool: Convert between image formats. Free Image Convert Tool in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/image-convert";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "image convert png jpeg webp resize quality strip metadata",
    "image convert",
    "image convert tool",
    "free online tool",
    "no signup"
  ],
  category: "Image",
});

export default function ImageConvertLayout({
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
