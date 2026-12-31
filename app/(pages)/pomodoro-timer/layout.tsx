import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Pomodoro Timer";
const toolDescription = "Focus timer with work and break intervals plus session history saved in your browser. Free Pomodoro Timer in your browser on eProd. No account needed.";
const toolPath = "/pomodoro-timer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pomodoro timer focus work break session history",
    "pomodoro timer",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function PomodoroTimerLayout({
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
