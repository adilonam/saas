import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "pWin Calculator – Win Probability & Odds of Winning";
const toolDescription =
  "Free pWin calculator and win probability calculator. Estimate bid win probability with a scorecard, calculate odds of winning from a W/L record, or convert decimal odds—no signup.";
const toolPath = "/win-probability-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pwin calculator",
    "pWin calculator",
    "win probability calculator",
    "calculate odds of winning",
    "win rate calculator",
    "probability of win",
    "bid win probability",
    "proposal pWin",
    "how to calculate pwin",
    "odds probability calculator",
  ],
  category: "Calculators",
});

export default function WinProbabilityCalculatorLayout({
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
