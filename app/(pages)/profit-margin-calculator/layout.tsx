import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Profit Margin Calculator";
const toolDescription = "Gross profit, margin %, and markup % from cost and selling price. Free Profit Margin Calculator online at eProd\u2014no signup or install required.";
const toolPath = "/profit-margin-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "profit margin markup COGS selling price gross margin",
    "profit margin calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function ProfitMarginCalculatorLayout({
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
