import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Countdown Generator – Free Online Countdown Maker & Clock";
const toolDescription =
  "Free online countdown generator, countdown maker, and countdown clock generator. Create a live timer, share a link, or embed on any website—no signup.";
const toolPath = "/countdown-timer-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "countdown generator",
    "online countdown generator",
    "countdown maker",
    "countdown clock generator",
    "countdown creator",
    "countdown generator for website",
    "online countdown timer generator",
    "countdown timer generator",
    "countdown builder",
    "free countdown timer",
  ],
  category: "Time Tools",
});

export default function CountdownTimerGeneratorLayout({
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
