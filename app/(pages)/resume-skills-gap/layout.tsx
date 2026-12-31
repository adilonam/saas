import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Resume Skills Gap Suggester";
const toolDescription = "Quick keyword overlap plus optional AI narrative comparing your resume to the JD. Free Resume Skills Gap Suggester on eProd\u2014no signup required.";
const toolPath = "/resume-skills-gap";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "resume job description skills gap keywords interview prep ai",
    "resume skills gap",
    "resume skills gap suggester",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function ResumeSkillsGapLayout({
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
