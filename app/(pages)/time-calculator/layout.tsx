import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "Date & Time Duration Calculator – Free";
const toolDescription =
  "Free date & time duration calculator. Measure elapsed time or time since a past clock, and add or subtract hours and minutes—no signup on eProd.";
const toolPath = "/time-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "date & time duration calculator",
    "date and time duration calculator",
    "elapsed time calculator",
    "time since calculator",
    "time period calculator",
    "hours calculator",
    "time calculator",
    "time duration calculator",
    "calculate duration",
    "hours between two dates",
    "duration between two dates",
    "hours and minutes calculator",
    "add and subtract time",
    "duration calculator",
    "time difference calculator",
    "how to calculate elapsed time",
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
