import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "ROI Calculator";
const toolDescription = "Free ROI calculator. Enter initial investment and final value to get ROI percent plus dollar gain or loss. No signup on eProd. Free forever.";
const toolPath = "/roi-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "roi return on investment gain loss calculator",
    "roi calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculator",
});

export default function RoiCalculatorLayout({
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
