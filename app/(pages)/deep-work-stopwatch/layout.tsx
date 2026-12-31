import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Deep Work Stopwatch";
const toolDescription = "Count-up stopwatch for deep-work blocks with optional session log in your browser. Free Deep Work Stopwatch in your browser on eProd. No account needed.";
const toolPath = "/deep-work-stopwatch";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "deep work stopwatch count up focus block timer",
    "deep work stopwatch",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function DeepWorkStopwatchLayout({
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
