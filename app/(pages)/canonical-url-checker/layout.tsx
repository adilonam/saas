import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Canonical URL Checker";
const toolDescription = "Free Canonical URL Checker on eProd. Compare a page URL to a canonical URL (or extract canonical from HTML). Runs in your browser with no signup.";
const toolPath = "/canonical-url-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "canonical url duplicate href seo",
    "canonical url checker",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function CanonicalUrlCheckerLayout({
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
