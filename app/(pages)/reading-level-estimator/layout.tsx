import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Reading Level Estimator";
const toolDescription = "Free Reading Level Estimator on eProd. Syllable heuristics and Flesch-style scores for drafts; optional AI coaching. Runs in your browser with no signup.";
const toolPath = "/reading-level-estimator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "reading level flesch kincaid syllables grade audience",
    "reading level estimator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ReadingLevelEstimatorLayout({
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
