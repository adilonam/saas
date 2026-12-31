import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Focus Session Planner";
const toolDescription = "Free Focus Session Planner on eProd. Plan deep-work blocks with repeatable focus and break intervals. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/focus-session-planner";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "focus session planner pomodoro deep work sessions break schedule",
    "focus session planner",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function FocusSessionPlannerLayout({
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
