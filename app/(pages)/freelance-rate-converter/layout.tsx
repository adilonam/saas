import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Freelance Rate \u2194 Annual Income";
const toolDescription = "Convert hourly bill rate to expected annual income and back, using work weeks and billable utilization. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/freelance-rate-converter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "freelance hourly rate annual income salary converter utilization billable",
    "freelance rate converter",
    "freelance rate \u2194 annual income",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function FreelanceRateConverterLayout({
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
