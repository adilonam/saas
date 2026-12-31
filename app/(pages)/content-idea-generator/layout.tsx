import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Content Idea Generator";
const toolDescription = "Free Content Idea Generator on eProd. Get 10 content ideas for your topic. Choose a format for better suggestions. Runs in your browser with no signup.";
const toolPath = "/content-idea-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "content ideas blog social video newsletter topic generator",
    "content idea generator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ContentIdeaGeneratorLayout({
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
