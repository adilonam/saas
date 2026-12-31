import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Time Zone Now Grid";
const toolDescription = "Free Time Zone Now Grid on eProd. See the current local date and time across regions you pick (updates every second). Runs in your browser with no signup.";
const toolPath = "/timezone-now-grid";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "timezone world clock now grid multiple zones",
    "timezone now grid",
    "time zone now grid",
    "free online tool",
    "no signup"
  ],
  category: "Productivity",
});

export default function TimezoneNowGridLayout({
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
