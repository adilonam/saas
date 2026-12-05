import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Team Shuffler – Free Random Team Generator";
const toolDescription =
  "Free team shuffler and random team generator. Split a name list into fair groups for class, sports, workshops, or meetings—no signup required.";
const toolPath = "/team-shuffler";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "team shuffler",
    "random team generator",
    "split group into teams",
    "random group maker",
    "team randomizer",
    "breakout group generator",
    "fair team splitter",
  ],
  category: "Productivity",
});

export default function TeamShufflerLayout({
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
