import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "File Size Compressor";
const toolDescription = "Free File Size Compressor on eProd. Compress images by resizing and reducing quality. Output is JPEG. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/file-size-compressor";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "compress image file size reduce resize jpeg",
    "file size compressor",
    "free online tool",
    "no signup"
  ],
  category: "File Tools",
});

export default function FileSizeCompressorLayout({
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
