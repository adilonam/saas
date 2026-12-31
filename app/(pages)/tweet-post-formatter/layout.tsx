import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Tweet/Post Formatter";
const toolDescription = "Paste long-form content to get it split into tweet-sized posts (280 chars) or a short thread. Free Tweet/Post Formatter on eProd\u2014no signup required.";
const toolPath = "/tweet-post-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "tweet formatter thread twitter post",
    "tweet post formatter",
    "tweet/post formatter",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function TweetPostFormatterLayout({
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
