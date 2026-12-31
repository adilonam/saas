import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "YouTube Title Generator";
const toolDescription = "Free YouTube Title Generator: Generate YouTube titles. Free YouTube Title Generator in your browser on eProd. No signup or install required.";
const toolPath = "/youtube-title-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "youtube title video seo",
    "youtube title generator",
    "free online tool",
    "no signup"
  ],
  category: "Social",
});

export default function YoutubeTitleGeneratorLayout({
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
