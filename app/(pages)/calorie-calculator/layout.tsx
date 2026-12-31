import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Calorie Calculator";
const toolDescription = "Estimate your daily calorie needs (TDEE) from age, sex, weight, height, and activity level. Maintain, lose, or gain weight. Free on eProd, no signup required.";
const toolPath = "/calorie-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "calorie calories tdee bmr daily intake weight loss gain maintain",
    "calorie calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function CalorieCalculatorLayout({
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
