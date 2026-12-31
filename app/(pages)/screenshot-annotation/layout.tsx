import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Screenshot Annotation Tool";
const toolDescription = "Free Screenshot Annotation Tool on eProd. Upload a screenshot, add arrows and text, then download the annotated image. Runs in your browser with no signup.";
const toolPath = "/screenshot-annotation";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "screenshot annotation draw arrow highlight annotate image",
    "screenshot annotation",
    "screenshot annotation tool",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ScreenshotAnnotationLayout({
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
