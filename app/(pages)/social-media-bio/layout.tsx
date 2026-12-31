import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Social Media Bio Generator";
const toolDescription = "Free Social Media Bio Generator on eProd. Get 3 short, engaging bios for your profile. Name and niche help personalize. Runs in your browser with no signup.";
const toolPath = "/social-media-bio";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "social media bio instagram twitter linkedin profile bio generator",
    "social media bio",
    "social media bio generator",
    "free online tool",
    "no signup"
  ],
  category: "Content Tools",
});

export default function SocialMediaBioLayout({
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
