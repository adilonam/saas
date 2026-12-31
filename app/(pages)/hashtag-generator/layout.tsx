import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Hashtag Generator";
const toolDescription = "Free hashtag generator for social posts. Build relevant tag ideas for Instagram, TikTok, and more on eProd. No signup or install required Works on mobile.";
const toolPath = "/hashtag-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "hashtag instagram tiktok social media",
    "hashtag generator",
    "free online tool",
    "no signup"
  ],
  category: "Social",
});

export default function HashtagGeneratorLayout({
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
