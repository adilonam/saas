import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Tone Checker";
const toolDescription = "Free Tone Checker on eProd. Quick signals plus AI coaching for email or Slack. Runs in your browser with no signup. Free on eProd, no signup required.";
const toolPath = "/tone-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "tone checker slack email draft ai workplace message",
    "tone checker",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ToneCheckerLayout({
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
