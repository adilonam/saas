import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "Leverage Calculator: Forex, Crypto & Stock Margin";
const toolDescription =
  "Free leverage calculator for forex, crypto, and stocks. Learn how to calculate leverage (position ÷ margin), required margin, and ratio—no signup on eProd.";
const toolPath = "/leverage-margin-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "leverage calculator",
    "calculate leverage",
    "how to calculate leverage",
    "leverage trading calculator",
    "stock leverage calculator",
    "leverage ratio calculator",
    "leverage trade calculator",
    "cfd leverage ratio calculator",
    "leverage rechner",
    "leverage berekenen",
    "hefboom berekenen",
    "margin calculator",
    "leverage profit calculator",
    "portfolio leverage calculator",
  ],
  category: "Calculators",
});

export default function LeverageMarginCalculatorLayout({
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
