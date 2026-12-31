import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Backlog prioritizer";
const toolDescription = "Free Backlog prioritizer on eProd. Score items with RICE or bucket them with MoSCoW. Runs in your browser with no signup. Free on eProd, no signup required.";
const toolPath = "/backlog-prioritizer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "backlog prioritize rice moscow scoring product owner",
    "backlog prioritizer",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function BacklogPrioritizerLayout({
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
