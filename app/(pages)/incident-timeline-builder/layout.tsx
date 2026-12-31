import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Incident timeline builder";
const toolDescription = "Free Incident timeline builder on eProd. UTC-ordered events with roles and links for postmortems. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/incident-timeline-builder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "incident timeline postmortem utc roles links outage",
    "incident timeline builder",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function IncidentTimelineBuilderLayout({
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
