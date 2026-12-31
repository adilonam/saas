import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Standup formatter";
const toolDescription = "Free Standup formatter on eProd. Yesterday / today / blockers into a clean snippet for Slack or your tracker. Runs in your browser with no signup.";
const toolPath = "/standup-formatter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "standup formatter yesterday today blockers scrum slack",
    "standup formatter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function StandupFormatterLayout({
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
