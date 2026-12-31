import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "CSV/XLSX Quick Profiler";
const toolDescription = "Free CSV/XLSX Quick Profiler on eProd. Upload CSV or XLSX and get a quick structural profile. Runs in your browser with no signup. Free on eProd, no signup.";
const toolPath = "/data-profiler";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "csv xlsx quick profiler data columns rows preview",
    "data profiler",
    "csv/xlsx quick profiler",
    "free online tool",
    "no signup"
  ],
  category: "File Tools",
});

export default function DataProfilerLayout({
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
