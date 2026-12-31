import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Life in Weeks Visualizer";
const toolDescription = "Free Life in Weeks Visualizer on eProd. One square per week of your life. See how many you&apos;ve used. Runs in your browser with no signup.";
const toolPath = "/life-in-weeks";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "life in weeks calendar weeks lived visualizer",
    "life in weeks",
    "life in weeks visualizer",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function LifeInWeeksLayout({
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
