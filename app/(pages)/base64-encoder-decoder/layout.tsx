import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Base64 Encoder Decoder";
const toolDescription = "Free Base64 Encoder Decoder: Encode/decode Base64. Free Base64 Encoder Decoder in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/base64-encoder-decoder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "base64 encode decode utf-8",
    "base64 encoder decoder",
    "free online tool",
    "no signup"
  ],
  category: "Developer",
});

export default function Base64EncoderDecoderLayout({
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
