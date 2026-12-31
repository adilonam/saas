import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Commission Impact Calculator";
const toolDescription = "Free commission impact calculator. Estimate round-turn trading fees against position size in your browser on eProd. No signup or install required.";
const toolPath = "/commission-impact-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "commission impact calculator round turn fees trading",
    "commission impact calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function CommissionImpactCalculatorLayout({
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
