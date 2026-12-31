import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Color Converter";
const toolDescription = "Free color converter for hex, RGB, and HSL. Paste one format and copy the others instantly on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/color-converter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "color hex rgb hsl convert",
    "color converter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ColorConverterLayout({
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
