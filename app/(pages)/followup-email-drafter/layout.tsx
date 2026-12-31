import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Follow-up Email Drafter";
const toolDescription = "Free Follow-up Email Drafter on eProd. Generate a clear follow-up email from your context and requested update. Runs in your browser with no signup.";
const toolPath = "/followup-email-drafter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "follow up email drafter reminder response template",
    "followup email drafter",
    "follow-up email drafter",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function FollowupEmailDrafterLayout({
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
