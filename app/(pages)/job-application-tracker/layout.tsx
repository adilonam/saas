import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Free Job Application Tracker – No Sign-Up";
const toolDescription =
  "Free job application tracker. Log companies, roles, stages, dates, and contacts in your browser, then export CSV anytime—no signup required on eProd.";
const toolPath = "/job-application-tracker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "job application tracker",
    "free job application tracker",
    "job tracker no signup",
    "application tracker spreadsheet",
    "track job applications",
    "job search tracker",
    "interview stage tracker",
  ],
  category: "Productivity",
});

export default function JobApplicationTrackerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "BusinessApplication",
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
