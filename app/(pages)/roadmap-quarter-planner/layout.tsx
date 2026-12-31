import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Roadmap quarter planner";
const toolDescription = "Themes for the quarter, then initiatives (optionally tagged with `Theme | Initiative`). Free Roadmap quarter planner on eProd\u2014no signup required.";
const toolPath = "/roadmap-quarter-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "roadmap quarter themes initiatives planning product",
    "roadmap quarter planner",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function RoadmapQuarterPlannerLayout({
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
