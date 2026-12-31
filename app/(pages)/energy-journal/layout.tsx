import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Energy journal";
const toolDescription = "Free Energy journal on eProd. Rate focus 1\u201310 for each hour of the day (local time). Data is stored in this browser. Runs in your browser with no signup.";
const toolPath = "/energy-journal";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "energy journal focus hourly rating 1 to 10 productivity",
    "energy journal",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function EnergyJournalLayout({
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
