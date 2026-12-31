import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Customer Lifetime Value Calculator";
const toolDescription = "Free Customer Lifetime Value Calculator on eProd. Estimate CLV from average revenue per user and monthly churn rate. Runs in your browser with no signup.";
const toolPath = "/clv-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "clv ltv customer lifetime value arpu churn",
    "clv calculator",
    "customer lifetime value calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function ClvCalculatorLayout({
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
