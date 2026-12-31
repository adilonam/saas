import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Smart Task Prioritizer (Eisenhower Matrix)";
const toolDescription = "Free Smart Task Prioritizer (Eisenhower Matrix) on eProd. Format: `task,urgency(1-5),importance(1-5)` one per line. Runs in your browser with no signup.";
const toolPath = "/task-prioritizer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "smart task prioritizer eisenhower matrix urgent important",
    "task prioritizer",
    "smart task prioritizer (eisenhower matrix)",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function TaskPrioritizerLayout({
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
