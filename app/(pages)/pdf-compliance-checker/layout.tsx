import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "PDF Compliance Checker";
const toolDescription = "Free PDF Compliance Checker: Check PDF compliance. Free PDF Compliance Checker in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/pdf-compliance-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "pdf compliance metadata checker policy",
    "pdf compliance checker",
    "free online tool",
    "no signup"
  ],
  category: "PDF",
});

export default function PdfComplianceCheckerLayout({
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
