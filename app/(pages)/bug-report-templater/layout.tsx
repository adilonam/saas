import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Bug report templater";
const toolDescription = "Free Bug report templater on eProd. Repro steps, environment, expected vs actual \u2014 ready to paste into Linear or GitHub. Runs in your browser with no signup.";
const toolPath = "/bug-report-templater";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "bug report template repro steps environment expected actual defect",
    "bug report templater",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function BugReportTemplaterLayout({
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
