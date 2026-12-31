import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Break-even Calculator";
const toolDescription = "Find how many units you need to sell to cover fixed and variable costs. Break-even point and revenue. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/breakeven-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "break even breakeven fixed costs variable price units calculator",
    "breakeven calculator",
    "break-even calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculator",
});

export default function BreakevenCalculatorLayout({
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
