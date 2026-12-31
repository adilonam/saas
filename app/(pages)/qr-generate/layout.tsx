import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Text QR Generator";
const toolDescription = "Free QR code generator. Create a downloadable QR image from any text or URL in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/qr-generate";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "qr code generator text box size border",
    "qr generate",
    "text qr generator",
    "free online tool",
    "no signup"
  ],
  category: "Generator",
});

export default function QrGenerateLayout({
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
