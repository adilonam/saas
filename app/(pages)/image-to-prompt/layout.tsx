import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Image to Prompt";
const toolDescription = "Free Image to Prompt: Generate AI prompts from images. Free Image to Prompt in your browser on eProd. No signup or install required Works on mobile and desktop.";
const toolPath = "/image-to-prompt";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "image to prompt midjourney flux stable diffusion",
    "image to prompt",
    "free online tool",
    "no signup"
  ],
  category: "Image",
});

export default function ImageToPromptLayout({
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
