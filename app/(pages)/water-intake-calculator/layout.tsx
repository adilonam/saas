import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Water Intake Calculator";
const toolDescription = "Estimate daily water intake from body weight and activity level. Free Water Intake Calculator online at eProd\u2014no signup or install required.";
const toolPath = "/water-intake-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "water intake daily hydration ml kg activity",
    "water intake calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function WaterIntakeCalculatorLayout({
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
