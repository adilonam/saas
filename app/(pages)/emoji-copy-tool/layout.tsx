import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Emoji Copy Tool";
const toolDescription = "Free emoji copy tool. Browse popular emojis and copy them for captions or messages in your browser on eProd. No signup or install required Works on mobile.";
const toolPath = "/emoji-copy-tool";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "emoji copy paste picker social caption",
    "emoji copy tool",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function EmojiCopyToolLayout({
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
