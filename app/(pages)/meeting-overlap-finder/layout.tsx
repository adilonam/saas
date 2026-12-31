import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "World Meeting Overlap Finder";
const toolDescription = "Free World Meeting Overlap Finder on eProd. Scan a date range for meeting slots where everyone\u2019s local work hours overlap (runs in your browser only). Runs.";
const toolPath = "/meeting-overlap-finder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "meeting overlap slots time zone working hours scan",
    "meeting overlap finder",
    "world meeting overlap finder",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function MeetingOverlapFinderLayout({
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
