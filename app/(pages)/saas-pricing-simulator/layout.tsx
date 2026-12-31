import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "SaaS Pricing Simulator";
const toolDescription = "Free SaaS Pricing Simulator on eProd. Simulate MRR, churn impact, and ARPU from your key metrics. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/saas-pricing-simulator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "saas mrr churn arpu pricing simulator",
    "saas pricing simulator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SaasPricingSimulatorLayout({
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
