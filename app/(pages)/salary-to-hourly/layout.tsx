import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Salary to Hourly Calculator";
const toolDescription = "Convert annual salary to an equivalent hourly rate using hours per week and weeks per year. Free Salary to Hourly Calculator in your browser on eProd.";
const toolPath = "/salary-to-hourly";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "salary to hourly rate convert annual gross equivalent",
    "salary to hourly",
    "salary to hourly calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function SalaryToHourlyLayout({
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
