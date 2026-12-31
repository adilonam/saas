import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Hourly to Salary Calculator";
const toolDescription = "Convert an hourly wage to annual and monthly salary using hours per week and weeks per year. Free Hourly to Salary Calculator in your browser on eProd.";
const toolPath = "/hourly-to-salary";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "hourly to salary annual monthly wage convert rate",
    "hourly to salary",
    "hourly to salary calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function HourlyToSalaryLayout({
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
