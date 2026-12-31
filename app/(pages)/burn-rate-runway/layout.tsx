import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Burn Rate Runway";
const toolDescription = "Estimate how long cash lasts from balance and average monthly net burn (simple runway, not startup valuation). Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/burn-rate-runway";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "burn rate runway months cash savings monthly expenses freelance simple",
    "burn rate runway",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function BurnRateRunwayLayout({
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
