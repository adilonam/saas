import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Release notes polisher";
const toolDescription = "Polish draft release notes with optional AI: clearer tone and structure while keeping facts accurate. Free on eProd\u2014runs in your browser, no signup.";
const toolPath = "/release-notes-polisher";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "release notes polish tone ai changelog",
    "release notes polisher",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ReleaseNotesPolisherLayout({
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
