import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Salary After Tax Calculator";
const toolDescription = "Free Salary After Tax Calculator on eProd. Estimate take-home pay from gross salary and tax rate. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/salary-after-tax-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "salary after tax take home pay gross net tax calculator",
    "salary after tax calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function SalaryAfterTaxCalculatorLayout({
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
