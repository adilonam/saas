import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Retrospective board";
const toolDescription = "Free Retrospective board on eProd. Capture went well, improve, and actions \u2014 then export as a short markdown note. Runs in your browser with no signup.";
const toolPath = "/retrospective-board";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "retrospective went well improve actions sprint retro",
    "retrospective board",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function RetrospectiveBoardLayout({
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
