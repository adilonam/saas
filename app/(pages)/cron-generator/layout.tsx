import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Cron Generator";
const toolDescription = "Build cron expressions for minute, hour, day, month, weekday. Presets for common schedules. Free Cron Generator in your browser on eProd. No account needed.";
const toolPath = "/cron-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "cron expression generator schedule job",
    "cron generator",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function CronGeneratorLayout({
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
