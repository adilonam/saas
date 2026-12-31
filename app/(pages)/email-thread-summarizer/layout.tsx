import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Email Thread Summarizer";
const toolDescription = "Paste a long thread and get a compact summary with key points and likely action items. Free Email Thread Summarizer on eProd\u2014no signup required.";
const toolPath = "/email-thread-summarizer";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "email thread summarizer inbox summary key points action items",
    "email thread summarizer",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function EmailThreadSummarizerLayout({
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
