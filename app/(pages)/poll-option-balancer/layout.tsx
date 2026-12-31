import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Poll Option Balancer";
const toolDescription = "One option per line: dedupe (case-insensitive), optional shuffle, trim to max length. Free Poll Option Balancer on eProd\u2014no signup required.";
const toolPath = "/poll-option-balancer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "poll options shuffle dedupe trim survey",
    "poll option balancer",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function PollOptionBalancerLayout({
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
