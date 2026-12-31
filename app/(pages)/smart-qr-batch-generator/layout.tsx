import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Smart QR Batch Generator";
const toolDescription = "Free Smart QR Batch Generator on eProd. Generate QR images in bulk (one line per value) and download all outputs as ZIP. Runs in your browser with no signup.";
const toolPath = "/smart-qr-batch-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "smart qr batch generator qr bulk zip export",
    "smart qr batch generator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SmartQrBatchGeneratorLayout({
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
