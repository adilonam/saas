import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "SMART goal checker";
const toolDescription = "Prompts for each letter so your goal is specific, measurable, achievable, relevant, and time-bound. Free SMART goal checker on eProd\u2014no signup required.";
const toolPath = "/smart-goal-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "smart goal specific measurable achievable relevant time bound worksheet",
    "smart goal checker",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function SmartGoalCheckerLayout({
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
