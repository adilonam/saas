import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "AI Cold Outreach Email Generator – Free Cold Email Writer";
const toolDescription =
  "Free AI cold outreach email generator and cold email writer. Draft personalized cold outreach emails in your browser—no signup, no subscription.";
const toolPath = "/ai-cold-outreach";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "AI cold outreach email generator",
    "free cold email writer",
    "cold outreach drafter",
    "cold outreach email generator",
    "AI cold email writer",
    "cold email generator free",
    "cold outreach template generator",
  ],
  category: "AI Writing Tools",
});

export default function AIColdOutreachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "BusinessApplication",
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
