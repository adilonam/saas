import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "GPA Calculator";
const toolDescription = "Calculate your Grade Point Average (GPA) from letter grades and credit hours. Add multiple courses and see your cumulative GPA. Free on eProd, no signup.";
const toolPath = "/gpa-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "gpa grade point average letter grade credits calculator",
    "gpa calculator",
    "free online tool",
    "no signup"
  ],
  category: "Calculators",
});

export default function GpaCalculatorLayout({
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
