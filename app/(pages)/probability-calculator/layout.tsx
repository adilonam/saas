import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Probability Calculator";
const toolDescription = "Single probability, P(A and B) / P(A or B), or combinations (n choose k). Free online probability calculator. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/probability-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "probability P(A) P(B) combinations n choose k calculator",
    "probability calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function ProbabilityCalculatorLayout({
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
