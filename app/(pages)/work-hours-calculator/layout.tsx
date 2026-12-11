import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Work Hours Calculator – Hours Worked with Breaks";
const toolDescription =
  "Free work hours calculator. Enter start time, end time, and unpaid break minutes to get net hours and decimal hours—overnight shifts supported. No signup.";
const toolPath = "/work-hours-calculator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "work hours calculator",
    "how to calculate work hours",
    "calculate hours worked with breaks",
    "hours worked calculator",
    "timesheet hours calculator",
    "decimal hours calculator",
    "overnight shift hours",
  ],
  category: "Productivity",
});

export default function WorkHoursCalculatorLayout({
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
