import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Open Graph Preview";
const toolDescription = "Free Open Graph Preview on eProd. Preview how a link card might look when shared (title, description, image). Runs in your browser with no signup.";
const toolPath = "/open-graph-preview";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "open graph og preview social share facebook linkedin",
    "open graph preview",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function OpenGraphPreviewLayout({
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
