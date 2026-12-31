import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Compress Image";
const toolDescription = "Free image compressor. Shrink JPEG, PNG, or WebP file size with quality controls in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/compress-image";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "compress image jpeg png webp resize quality strip metadata",
    "compress image",
    "free online tool",
    "no signup"
  ],
  category: "Image",
});

export default function CompressImageLayout({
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
