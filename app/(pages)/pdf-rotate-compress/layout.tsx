import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Rotate + Compress";
const toolDescription = "Free PDF Rotate + Compress: Rotate and compress PDF. Free PDF Rotate + Compress in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/pdf-rotate-compress";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf rotate compress pipeline optimize",
    "pdf rotate compress",
    "pdf rotate + compress",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfRotateCompressLayout({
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
