import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Simple Tax Calculator";
const toolDescription = "Add a tax rate to a subtotal, or split a tax-included total into subtotal and tax. Free Simple Tax Calculator in your browser on eProd. No account needed.";
const toolPath = "/tax-calculator-simple";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "tax calculator subtotal included VAT sales tax percent",
    "tax calculator simple",
    "simple tax calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function TaxCalculatorSimpleLayout({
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
