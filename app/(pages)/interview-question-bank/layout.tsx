import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Interview Question Bank";
const toolDescription = "Free Interview Question Bank on eProd. Save Q/A pairs and review due cards with spaced repetition (0\u20135 quality). Runs in your browser with no signup.";
const toolPath = "/interview-question-bank";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "interview questions spaced repetition sm2 flashcards behavioral",
    "interview question bank",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function InterviewQuestionBankLayout({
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
