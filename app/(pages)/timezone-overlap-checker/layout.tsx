import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Time Zone Overlap Checker";
const toolDescription = "Enter each person&apos;s time zone and local working hours on a chosen date to see when everyone is available at once. Free on eProd, no signup.";
const toolPath = "/timezone-overlap-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "timezone overlap meeting availability working hours remote",
    "timezone overlap checker",
    "time zone overlap checker",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function TimezoneOverlapCheckerLayout({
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
