import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "TOTP generator";
const toolDescription = "Free TOTP generator on eProd. RFC 6238 TOTP (SHA-1) from a Base32 secret using your browser clock. Runs in your browser with no signup. Free on eProd, no.";
const toolPath = "/totp-generator";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "totp authenticator code base32 rfc6238 otp",
    "totp generator",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function TotpGeneratorLayout({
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
