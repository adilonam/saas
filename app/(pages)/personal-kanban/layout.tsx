import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Personal Kanban";
const toolDescription = "Simple To do, Doing, and Done board with local persistence. Free Personal Kanban online at eProd\u2014no signup or install required. Free on eProd, no signup.";
const toolPath = "/personal-kanban";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "personal kanban todo doing done board",
    "personal kanban",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function PersonalKanbanLayout({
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
