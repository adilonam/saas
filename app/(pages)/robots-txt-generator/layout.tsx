import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Robots.txt Generator";
const toolDescription = "Free Robots.txt Generator on eProd. Build a basic robots.txt for crawlers (allow, disallow, sitemap). Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/robots-txt-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "robots.txt generator crawler disallow sitemap",
    "robots txt generator",
    "robots.txt generator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function RobotsTxtGeneratorLayout({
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
