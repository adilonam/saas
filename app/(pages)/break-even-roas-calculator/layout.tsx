import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Break Even Roas Calculator";
const toolDescription = "Free Break Even Roas Calculator on eProd. Use this online tool in your browser\u2014no signup, no install, no subscription. Free on eProd, no signup required.";
const toolPath = "/break-even-roas-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "break even roas calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function BreakEvenRoasCalculatorLayout({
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
