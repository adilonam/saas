import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Flashcard Maker";
const toolDescription = "Free Flashcard Maker on eProd. One bullet per line. Use. Runs in your browser with no signup. Free Flashcard Maker on eProd\u2014runs in your browser with no signup.";
const toolPath = "/flashcard-maker";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "flashcards bullets study expand ai front back",
    "flashcard maker",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function FlashcardMakerLayout({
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
