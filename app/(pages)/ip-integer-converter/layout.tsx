import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "IP Integer Converter";
const toolDescription = "Free IP Integer Converter on eProd. Convert dotted IPv4 to a 32-bit decimal and back (unsigned). Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/ip-integer-converter";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "ip address integer 32 bit dotted decimal convert",
    "ip integer converter",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function IpIntegerConverterLayout({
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
