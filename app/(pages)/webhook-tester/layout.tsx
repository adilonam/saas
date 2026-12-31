import { generateToolMetadata, generateJsonLd } from "@/lib/metadata-utils";
import { Metadata } from "next";

const toolName = "Webhook tester";
const toolDescription = "Unique URL that records the last 50 inbound requests (in-memory on\n              this server \u2014 fine for local tests; production may vary by host). Free on.";
const toolPath = "/webhook-tester";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "webhook test receiver debug payload inbound http",
    "webhook tester",
    "free online tool",
    "no signup"
  ],
  category: "Developer Tools",
});

export default function WebhookTesterLayout({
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
