import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Deep-Work Quota Tracker";
const toolDescription = "Set a weekly deep-work target and log hours; progress stays in your browser. Free Deep-Work Quota Tracker in your browser on eProd. No account needed.";
const toolPath = "/deep-work-quota-tracker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "deep work hours week target quota tracker focus",
    "deep work quota tracker",
    "deep-work quota tracker",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function DeepWorkQuotaTrackerLayout({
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
