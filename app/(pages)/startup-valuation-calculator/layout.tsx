import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Startup Valuation Calculator";
const toolDescription = "Free Startup Valuation Calculator on eProd. Estimate valuation from revenue, growth, margin, and multiple. Runs in your browser with no signup.";
const toolPath = "/startup-valuation-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "startup valuation revenue growth multiple",
    "startup valuation calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function StartupValuationCalculatorLayout({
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
