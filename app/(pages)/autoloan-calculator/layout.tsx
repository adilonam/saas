import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Auto Loan Calculator";
const toolDescription = "Calculate monthly payment, total interest, and total cost for a car loan. Enter loan amount, APR, and term. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/autoloan-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "auto loan car loan monthly payment interest calculator",
    "autoloan calculator",
    "auto loan calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function AutoloanCalculatorLayout({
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
