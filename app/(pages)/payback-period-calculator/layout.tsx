import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Payback Period Calculator";
const toolDescription = "Free Payback Period Calculator on eProd. Use this online tool in your browser\u2014no signup, no install, no subscription. Free on eProd, no signup required.";
const toolPath = "/payback-period-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "payback period calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function PaybackPeriodCalculatorLayout({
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
