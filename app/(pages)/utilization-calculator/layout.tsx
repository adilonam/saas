import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Utilization Calculator";
const toolDescription = "Calculate utilization as billable hours divided by available hours. Free Utilization Calculator online at eProd\u2014no signup or install required.";
const toolPath = "/utilization-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "utilization billable hours available hours percentage freelance agency",
    "utilization calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function UtilizationCalculatorLayout({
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
