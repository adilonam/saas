import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Subject Line A/B Idea Lab";
const toolDescription = "Compare two email subject lines and optionally generate A/B pairs with AI. Free Subject Line A/B Idea Lab in your browser on eProd. No account needed.";
const toolPath = "/subject-line-ab-lab";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "subject line ab test email marketing open rate ideas",
    "subject line ab lab",
    "subject line a/b idea lab",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SubjectLineAbLabLayout({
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
