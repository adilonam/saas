import { generateToolMetadata, generateJsonLd } from '@/lib/metadata-utils';
import { Metadata } from 'next';

const toolName = "Free Encrypted File & Text Sharing – No Sign-Up";
const toolDescription =
  "Free end-to-end encrypted file & text sharing via 6-digit room codes or QR. Up to 20 GB, encrypted relay, no database storage, no sign-up on eProd.";
const toolPath = "/share";

export const metadata: Metadata = generateToolMetadata({
  title: toolName,
  description: toolDescription,
  path: toolPath,
  keywords: [
    "encrypted file sharing",
    "secure file share",
    "encrypted file transfer",
    "private file share",
    "end-to-end encryption",
    "secure text share",
    "room code file share",
    "anonymous file sharing",
    "send files without signup",
  ],
  category: "File Tools",
});

export default function ShareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = generateJsonLd({
    name: toolName,
    description: toolDescription,
    url: `https://www.eprod.io${toolPath}`,
    applicationCategory: "UtilityApplication",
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
