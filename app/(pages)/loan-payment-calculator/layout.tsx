import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Loan Payment Calculator";
const toolDescription = "Free Loan Payment Calculator: Calculate loan payments. Free Loan Payment Calculator in your browser on eProd. No signup or install required.";
const toolPath = "/loan-payment-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "loan payment monthly payment interest calculator mortgage",
    "loan payment calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculator",
});

export default function LoanPaymentCalculatorLayout({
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
