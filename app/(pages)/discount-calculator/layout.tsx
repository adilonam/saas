import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Discount Calculator";
const toolDescription = "Calculate sale price from discount percent or find discount percent from original and sale price. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/discount-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "discount sale price percent off original price calculator",
    "discount calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculator",
});

export default function DiscountCalculatorLayout({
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
