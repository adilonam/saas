import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "CSS Gradient Generator";
const toolDescription = "Free CSS Gradient Generator on eProd. Build a two-stop linear gradient and copy the CSS value. Runs in your browser with no signup. Free on eProd, no signup.";
const toolPath = "/css-gradient-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "css linear gradient generator background",
    "css gradient generator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function CssGradientGeneratorLayout({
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
