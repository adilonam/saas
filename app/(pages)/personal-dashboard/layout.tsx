import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Personal Dashboard";
const toolDescription = "Free Personal Dashboard on eProd. Lightweight widgets: weather (Open-Meteo), local todos, and an optional AI focus line. Runs in your browser with no signup.";
const toolPath = "/personal-dashboard";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "dashboard weather todos focus quote widgets",
    "personal dashboard",
    "free online tool",
    "no signup"
  ],
  category: "Tools",
});

export default function PersonalDashboardLayout({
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
