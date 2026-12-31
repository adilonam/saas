import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Caption Formatter";
const toolDescription = "Free Caption Formatter on eProd. Normalize line breaks and trim spacing for Instagram, TikTok, or YouTube descriptions. Runs in your browser with no signup.";
const toolPath = "/caption-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "caption format instagram tiktok line breaks trim",
    "caption formatter",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function CaptionFormatterLayout({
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
