import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "JWT Token Decoder";
const toolDescription = "Free JWT token decoder. Inspect header and payload claims from a JSON Web Token in your browser on eProd. No signup or install required Works on mobile and.";
const toolPath = "/jwt-decoder";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "jwt token decode json web token header payload",
    "jwt decoder",
    "jwt token decoder",
    "free online tool",
    "no signup"
  ],
  category: "Developer",
});

export default function JwtDecoderLayout({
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
