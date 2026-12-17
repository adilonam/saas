import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "LinkedIn Headline Combiner – Free LinkedIn Headline Generator";
const toolDescription =
  "Free LinkedIn headline combiner and headline generator. Merge role, specialty, and proof into one clear LinkedIn headline—optional AI polish, no signup.";
const toolPath = "/linkedin-headline-combiner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "linkedin headline generator",
    "linkedin headline combiner",
    "how to write a linkedin headline",
    "linkedin headline examples",
    "linkedin headline formula",
    "linkedin profile headline",
    "linkedin headline maker",
    "free linkedin headline generator",
  ],
  category: "Career Tools",
});

export default function LinkedInHeadlineCombinerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "BusinessApplication",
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
