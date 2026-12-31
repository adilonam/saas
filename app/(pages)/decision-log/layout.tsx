import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Decision log";
const toolDescription = "Free Decision log on eProd. Record context, options, what you chose, and when to revisit \u2014 stored locally. Runs in your browser with no signup.";
const toolPath = "/decision-log";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "decision log context options chosen revisit adr",
    "decision log",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function DecisionLogLayout({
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
