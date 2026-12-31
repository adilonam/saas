import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "vCard QR Generator";
const toolDescription = "Free vCard QR Generator: Generate contact QR codes. Free vCard QR Generator in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/vcard-qr-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "vcard qr contact card business phone email",
    "vcard qr generator",
    "free online tool",
    "no signup"
  ],
  category: "Generator",
});

export default function VcardQrGeneratorLayout({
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
