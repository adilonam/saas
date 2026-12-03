import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Countdown Timer Generator – Free Online Countdown for Websites";
const toolDescription =
  "Free countdown timer generator for websites and events. Create a live online countdown, then share a link or embed it—no signup.";
const toolPath = "/countdown-timer-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "countdown timer generator",
    "countdown generator for website",
    "online countdown generator",
    "countdown generator",
    "countdown maker",
    "countdown clock generator",
    "countdown creator",
    "countdown builder",
    "countdown generator for facebook",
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
