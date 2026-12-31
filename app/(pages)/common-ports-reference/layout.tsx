import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Common Ports Reference";
const toolDescription = "Free Common Ports Reference on eProd. Cheat sheet for well-known TCP/UDP ports with short explanations. Runs in your browser with no signup.";
const toolPath = "/common-ports-reference";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "tcp udp port list cheat sheet ssh http https dns",
    "common ports reference",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function CommonPortsReferenceLayout({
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
