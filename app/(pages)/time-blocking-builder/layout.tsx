import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Time Blocking Builder";
const toolDescription = "Free Time Blocking Builder on eProd. Build a simple day schedule with focused time blocks. Runs in your browser with no signup. Free on eProd, no signup.";
const toolPath = "/time-blocking-builder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "time blocking builder schedule calendar blocks productivity",
    "time blocking builder",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function TimeBlockingBuilderLayout({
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
