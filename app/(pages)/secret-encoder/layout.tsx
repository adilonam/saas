import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Secret encoder";
const toolDescription = "Encode or decode UTF-8 text as hex or Base32 (handy for TOTP\n              secrets and byte dumps). Free Secret encoder on eProd\u2014no signup required.";
const toolPath = "/secret-encoder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "base32 hex encode decode secret utf8 bytes",
    "secret encoder",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function SecretEncoderLayout({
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
