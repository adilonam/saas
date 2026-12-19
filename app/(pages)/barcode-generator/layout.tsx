import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Free Barcode Generator Online – Create Barcode PNG";
const toolDescription =
  "Free barcode generator online. Create CODE128, EAN, UPC, and more barcode images in your browser—download or save as PNG. No signup.";
const toolPath = "/barcode-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "free barcode generator online",
    "create barcode PNG",
    "barcode SVG generator",
    "CODE128 barcode generator",
    "EAN barcode generator",
    "UPC barcode maker",
    "online barcode creator",
  ],
  category: "Generators",
});

export default function BarcodeGeneratorLayout({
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
