import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Ad ROI Calculator";
const toolDescription = "Free ad ROI calculator. Estimate return from ad spend using revenue and advertising cost in your browser. No signup on eProd. Free forever. No account needed.";
const toolPath = "/ad-roi-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "ad roi roas ad spend revenue calculator",
    "ad roi calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function AdRoiCalculatorLayout({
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
