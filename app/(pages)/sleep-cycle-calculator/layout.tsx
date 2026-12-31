import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Sleep Cycle Calculator";
const toolDescription = "Suggested bedtimes based on 90-minute sleep cycles and your wake-up time. Free Sleep Cycle Calculator in your browser on eProd. No account needed.";
const toolPath = "/sleep-cycle-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "sleep cycle bedtime wake 90 minutes REM",
    "sleep cycle calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function SleepCycleCalculatorLayout({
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
