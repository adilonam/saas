import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meeting Cost Calculator";
const toolDescription = "Estimate the cost of a meeting from hourly rates, headcount, and duration. Free Meeting Cost Calculator in your browser on eProd. No account needed.";
const toolPath = "/meeting-cost-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meeting cost hourly rate attendees duration estimate",
    "meeting cost calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function MeetingCostCalculatorLayout({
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
