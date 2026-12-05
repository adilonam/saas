import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Countdown Generator & Maker – Free Online Countdown Timer";
const toolDescription =
  "Free online countdown generator and maker. Create a live countdown timer, then share a link or embed the clock on any website—no signup needed.";
const toolPath = "/countdown-timer-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "countdown generator",
    "countdown maker",
    "online countdown timer generator",
    "online countdown generator",
    "countdown timer generator",
    "countdown clock generator",
    "countdown creator",
    "countdown builder",
    "countdown generator for website",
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
