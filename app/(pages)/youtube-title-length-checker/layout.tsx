import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "YouTube Title Length Checker (Free Character Counter)";
const toolDescription =
  "Free YouTube title length checker and character counter. Count characters and emoji against YouTube’s 100-character limit before you publish—instant, private, no signup.";
const toolPath = "/youtube-title-length-checker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "youtube title length checker",
    "youtube title length",
    "youtube character counter",
    "youtube title checker",
    "video title length",
    "youtube title character limit",
    "youtube seo",
    "title character limit",
    "youtube title limit",
  ],
  category: "YouTube Tools",
});

export default function YouTubeTitleLengthCheckerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "MultimediaApplication",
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
