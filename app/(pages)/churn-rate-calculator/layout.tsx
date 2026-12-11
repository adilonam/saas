import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Churn Rate Calculator – Free Online Churn Calculator";
const toolDescription =
  "Free churn rate calculator (churn calculator) for SaaS, subscriptions, or gyms. Enter start, end, and new customers to get customer churn, retention, and optional revenue churn impact—no signup.";
const toolPath = "/churn-rate-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "churn rate calculator",
    "churn calculator",
    "customer churn rate calculator",
    "gym churn rate calculator",
    "churn impact calculator",
    "customer churn calculator",
    "membership churn calculator",
    "monthly churn rate calculator",
    "churn rate berekenen",
    "churn rate rechner",
    "retention rate calculator",
  ],
  category: "Business Calculators",
});

export default function ChurnRateCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "FinanceApplication",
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
