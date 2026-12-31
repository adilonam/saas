import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Social Character Counter";
const toolDescription = "Compare draft length against Bluesky, Threads, X, and a LinkedIn ceiling at a glance. Free Social Character Counter on eProd\u2014no signup required.";
const toolPath = "/social-character-counter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "character count bluesky threads limit grapheme",
    "social character counter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SocialCharacterCounterLayout({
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
