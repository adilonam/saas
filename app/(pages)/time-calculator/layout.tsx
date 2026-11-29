import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "Time Calculator – Add & Subtract Hours and Minutes (Free)";
const toolDescription =
  "Free time calculator to add and subtract time, work with hours and minutes, and calculate elapsed time or duration between two clocks. No signup.";
const toolPath = "/time-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "time calculator",
    "add and subtract time",
    "hours and minutes calculator",
    "elapsed time calculator",
    "duration calculator",
    "add time",
    "subtract time",
    "time calculator hours and minutes",
    "how to calculate elapsed time",
    "add hours and minutes",
    "time difference calculator",
    "combine durations",
  ],
  category: "Calculators",
});

export default function TimeCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "UtilityApplication",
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
