import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "CIDR Calculator";
const toolDescription = "Free CIDR Calculator on eProd. IPv4 network, mask, broadcast, and usable host range from CIDR notation. Runs in your browser with no signup.";
const toolPath = "/cidr-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "cidr subnet mask network ipv4 usable hosts broadcast",
    "cidr calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function CidrCalculatorLayout({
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
