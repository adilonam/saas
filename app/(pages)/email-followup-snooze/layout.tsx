import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Email Follow-Up Snooze List";
const toolDescription = "Local-only follow-up reminders: who, when, and notes \u2014 stored in your browser. Free Email Follow-Up Snooze List in your browser on eProd. No account needed.";
const toolPath = "/email-followup-snooze";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "email follow up snooze reminder local browser list",
    "email followup snooze",
    "email follow-up snooze list",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function EmailFollowupSnoozeLayout({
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
