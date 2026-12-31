import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Sitemap Validator";
const toolDescription = "Free Sitemap Validator on eProd. Check well-formed XML, urlset structure, and loc URLs in a sitemap. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/sitemap-validator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "sitemap xml validator seo urls loc",
    "sitemap validator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SitemapValidatorLayout({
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
