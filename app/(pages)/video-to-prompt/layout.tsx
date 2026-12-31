import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Video to Prompt";
const toolDescription = "Upload a video and get a prompt from key frames \u2014 for AI image/video generation (Flux, Midjourney, Stable Diffusion). Free on eProd, no signup.";
const toolPath = "/video-to-prompt";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "video to prompt midjourney flux stable diffusion",
    "video to prompt",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function VideoToPromptLayout({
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
