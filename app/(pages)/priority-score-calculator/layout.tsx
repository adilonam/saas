import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Priority Score Calculator";
const toolDescription = "Free Priority Score Calculator on eProd. Use a simple prioritization model: (Impact x Urgency x Confidence) / Effort. Runs in your browser with no signup.";
const toolPath = "/priority-score-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "priority score calculator impact urgency confidence effort",
    "priority score calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function PriorityScoreCalculatorLayout({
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
