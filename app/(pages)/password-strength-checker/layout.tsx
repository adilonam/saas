import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Password Strength Checker";
const toolDescription = "Score your password strength and get quick improvement tips. Free Password Strength Checker online at eProd\u2014no signup or install required. Free on eProd, no.";
const toolPath = "/password-strength-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "password strength score security check",
    "password strength checker",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function PasswordStrengthCheckerLayout({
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
