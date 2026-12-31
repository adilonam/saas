import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Reading Time Estimator";
const toolDescription = "Estimate how long it takes to read your text using custom words per minute. Free Reading Time Estimator in your browser on eProd. No account needed.";
const toolPath = "/reading-time-estimator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "reading time wpm minutes estimate article",
    "reading time estimator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ReadingTimeEstimatorLayout({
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
