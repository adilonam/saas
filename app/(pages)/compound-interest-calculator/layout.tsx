import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Compound Interest Calculator";
const toolDescription = "Free Compound Interest Calculator on eProd. Future value and interest with compound frequency. Runs in your browser with no signup. Free on eProd, no signup.";
const toolPath = "/compound-interest-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "compound interest future value savings calculator",
    "compound interest calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function CompoundInterestCalculatorLayout({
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
