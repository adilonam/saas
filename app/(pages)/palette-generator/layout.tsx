import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "App Palette Generator";
const toolDescription = "Free App Palette Generator: Generate color palettes. Free App Palette Generator in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/palette-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "color palette hex ui brand app theme swatch design",
    "palette generator",
    "app palette generator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function PaletteGeneratorLayout({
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
