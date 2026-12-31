import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Hashtag Counter";
const toolDescription = "Free hashtag counter. Count unique and total hashtags in captions for Instagram or TikTok on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/hashtag-counter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "hashtag count instagram tiktok caption unique",
    "hashtag counter",
    "free online tool",
    "no signup"
  ],
  category: "Social",
});

export default function HashtagCounterLayout({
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
