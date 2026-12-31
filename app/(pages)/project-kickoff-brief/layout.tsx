import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Project Kickoff Brief Generator";
const toolDescription = "Free Project Kickoff Brief Generator on eProd. Create a concise kickoff brief from project basics for team alignment. Runs in your browser with no signup.";
const toolPath = "/project-kickoff-brief";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "project kickoff brief generator objective scope stakeholders timeline",
    "project kickoff brief",
    "project kickoff brief generator",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ProjectKickoffBriefLayout({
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
