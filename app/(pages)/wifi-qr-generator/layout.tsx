import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Wi\u2011Fi QR Generator";
const toolDescription = "Free Wi\u2011Fi QR Generator: Generate WiFi QR codes. Free Wi\u2011Fi QR Generator in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/wifi-qr-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "wifi qr code wpa network ssid scan connect",
    "wifi qr generator",
    "wi\u2011fi qr generator",
    "free online tool",
    "no signup"
  ],
  category: "Generator",
});

export default function WifiQrGeneratorLayout({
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
