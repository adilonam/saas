import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Screenshot to PDF Reporter";
const toolDescription = "Free Screenshot to PDF Reporter: Create PDF reports from screenshots. Free Screenshot to PDF Reporter in your browser on eProd. No account needed.";
const toolPath = "/screenshot-to-pdf-reporter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "screenshot to pdf reporter image to pdf batch report zip",
    "screenshot to pdf reporter",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function ScreenshotToPdfReporterLayout({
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
