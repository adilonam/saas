import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "User story splitter";
const toolDescription = "Free User story splitter on eProd. Structured \u201cAs a / I want / So that\u201d with optional notes for backlog cards. Runs in your browser with no signup.";
const toolPath = "/user-story-splitter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "user story as a i want so that agile backlog",
    "user story splitter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function UserStorySplitterLayout({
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
