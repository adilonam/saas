import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Forex Position Size Calculator";
const toolDescription = "Free Forex Position Size Calculator on eProd. Lot size from account balance, risk %, and stop loss in pips. Runs in your browser with no signup.";
const toolPath = "/forex-position-size-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "forex position size lot size pip risk calculator",
    "forex position size calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function ForexPositionSizeCalculatorLayout({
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
