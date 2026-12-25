import Link from "next/link";
import DashboardLayout from "components/DashboardLayout";
import ToolGuideLinks from "components/ToolGuideLinks";
import ShareClient from "./ShareClient";

const FAQ_ITEMS = [
  {
    q: "Is eProd Share free and do I need an account?",
    a: "Yes. Encrypted file and text sharing on this page is free with no sign-up and no subscription.",
  },
  {
    q: "How does encrypted file sharing with a room code work?",
    a: "One person creates a 6-digit room code (or QR). The other joins with that code. Both browsers establish an end-to-end encrypted channel; payloads travel over an encrypted relay. Nothing is stored in a database after the session.",
  },
  {
    q: "What is the maximum file size?",
    a: "You can send files up to 20 GB per transfer. For very large files, a desktop browser with Save to disk support works best on the receive side.",
  },
  {
    q: "Is this peer-to-peer WebRTC?",
    a: "No. eProd Share uses end-to-end encryption with an encrypted relay (not a claim of direct WebRTC peer-to-peer). Your content is encrypted in the browser before it leaves the device.",
  },
  {
    q: "Where can I learn the full workflow?",
    a: "Read the guide on how to send files without signing up for room codes, QR sharing, and related free tools like ZIP create.",
  },
];

export default function SharePage() {
  return (
    <DashboardLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_ITEMS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />

      <div className="mx-auto max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">
            Free Encrypted File &amp; Text Sharing
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            End-to-end encrypted sharing via 6-digit room codes or QR • Up to 20
            GB • No database storage • No sign-up
          </p>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm">
            New to room codes and QR sharing? Read{" "}
            <Link
              href="/blog/how-to-send-files-without-signing-up"
              className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
            >
              how to send files without signing up
            </Link>
            . Related tools:{" "}
            <Link
              href="/zip-create"
              className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
            >
              ZIP Create
            </Link>
            ,{" "}
            <Link
              href="/qr-generate"
              className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
            >
              QR Code Generator
            </Link>
            ,{" "}
            <Link
              href="/merge-pdf"
              className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
            >
              Merge PDF
            </Link>
            .
          </p>
        </div>

        <ToolGuideLinks
          toolPath="share"
          linkClassName="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700 dark:hover:text-indigo-300"
        />

        <ShareClient />

        <section className="mt-10">
          <h2 className="text-xl font-bold mb-4">FAQ</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200 dark:border-slate-700 p-4"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
