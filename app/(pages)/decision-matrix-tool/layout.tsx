import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Decision Matrix Tool";
const toolDescription = "Free Decision Matrix Tool on eProd. Score options by impact, effort, and risk to rank what to do first. Runs in your browser with no signup.";
const toolPath = "/decision-matrix-tool";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "decision matrix tool score options impact effort risk",
    "decision matrix tool",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function DecisionMatrixToolLayout({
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
