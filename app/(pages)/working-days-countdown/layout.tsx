import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Working-Days Countdown";
const toolDescription = "Calendar days and Mon\u2013Fri working days until a deadline, with optional holiday dates to skip. Free Working-Days Countdown on eProd\u2014no signup required.";
const toolPath = "/working-days-countdown";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "working days countdown deadline business days holidays",
    "working days countdown",
    "working-days countdown",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function WorkingDaysCountdownLayout({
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
