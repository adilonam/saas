import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "HMAC SHA-256";
const toolDescription = "Sign a UTF-8 message with a UTF-8 secret (Web Crypto). Compare with\n              Stripe-style v1 signatures or custom webhooks. Free on eProd, no signup.";
const toolPath = "/hmac-playground";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "hmac sha256 signature digest secret body hex",
    "hmac playground",
    "hmac sha-256",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function HmacPlaygroundLayout({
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
