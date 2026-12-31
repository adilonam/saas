import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Social Thread Splitter";
const toolDescription = "Free Social Thread Splitter on eProd. Split a long post into a numbered thread using common platform limits. Runs in your browser with no signup.";
const toolPath = "/social-thread-splitter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "thread splitter bluesky threads numbered long post",
    "social thread splitter",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SocialThreadSplitterLayout({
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
