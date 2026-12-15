import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "Free Time Calculator – Add & Subtract Hours and Minutes Online";
const toolDescription =
  "Free online time calculator: add or subtract hours and minutes, combine durations, or measure elapsed time between two clocks. Instant results—no signup.";
const toolPath = "/time-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "time period calculator",
    "hours calculator",
    "time calculator",
    "time duration calculator",
    "calculate duration",
    "hours between two dates",
    "duration between two dates",
    "hours and minutes calculator",
    "add and subtract time",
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
