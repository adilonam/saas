import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Image to PDF";
const toolDescription = "Free image to PDF converter. Combine PNG or JPG files into one PDF document in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/image-to-pdf";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "image to pdf convert png jpg quality strip metadata",
    "image to pdf",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function ImageToPdfLayout({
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
