import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Timestamp Converter";
const toolDescription = "Free Unix timestamp converter. Switch between epoch seconds, milliseconds, and readable dates on eProd. No signup or install required Works on mobile and.";
const toolPath = "/timestamp-converter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "timestamp unix epoch milliseconds iso date convert",
    "timestamp converter",
    "free online tool",
    "no signup"
  ],
  category: "Time",
});

export default function TimestampConverterLayout({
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
