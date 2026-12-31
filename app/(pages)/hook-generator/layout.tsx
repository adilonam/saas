import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Hook Generator";
const toolDescription = "Free Hook Generator on eProd. Simple fill-in hooks for short-form video or posts. Add your topic and copy what fits. Runs in your browser with no signup.";
const toolPath = "/hook-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "hook generator short form video viral opener",
    "hook generator",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function HookGeneratorLayout({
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
