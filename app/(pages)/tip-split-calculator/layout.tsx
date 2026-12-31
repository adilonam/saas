import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Tip Split Calculator";
const toolDescription = "Split a bill with tip: total per person and tip amount from bill, tip %, and party size. Free Tip Split Calculator in your browser on eProd.";
const toolPath = "/tip-split-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "tip split bill restaurant per person percentage",
    "tip split calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculator",
});

export default function TipSplitCalculatorLayout({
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
