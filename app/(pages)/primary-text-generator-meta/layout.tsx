import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Meta Ad Primary Text Generator – Free Ad Copy";
const toolDescription =
  "Free Meta ad primary text generator / Facebook ad copy planner. Estimate how many primary text variants you need across funnels and audiences—no signup.";
const toolPath = "/primary-text-generator-meta";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "Meta ad primary text generator",
    "free Facebook ad copy generator",
    "Meta primary text",
    "Facebook ad primary text",
    "ad copy variants Meta",
    "Facebook ads text planner",
    "Meta ads copy calculator",
  ],
  category: "Marketing Tools",
});

export default function PrimaryTextGeneratorMetaLayout({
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
