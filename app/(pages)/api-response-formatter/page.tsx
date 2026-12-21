"use client";

import { useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { CodeBracketSquareIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "What is an API response formatter?",
    a: "An API response formatter pretty-prints or minifies JSON so you can read nested fields or shrink payloads. Paste a response, then format or minify in your browser.",
  },
  {
    q: "Is this JSON formatter free?",
    a: "Yes. Format and minify JSON online with no signup or subscription.",
  },
  {
    q: "Does formatting change my data?",
    a: "Pretty-print only changes whitespace and indentation. Minify removes unnecessary whitespace. Invalid JSON will show an error instead of rewriting your input.",
  },
  {
    q: "Can I format large API responses?",
    a: "Yes for typical payloads your browser can handle. Very large documents may feel slower—try formatting a smaller sample first if your device struggles.",
  },
  {
    q: "What other free developer tools are available?",
    a: "Browse the free online productivity tools guide, or use JSON to CSV when you need tabular export from structured data.",
  },
];

export default function ApiResponseFormatterPage() {
  const [rawInput, setRawInput] = useState('{"name":"API","version":1}');
  const [formatted, setFormatted] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFormat = () => {
    setError(null);
    try {
      const parsed = JSON.parse(rawInput);
      setFormatted(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const handleMinify = () => {
    setError(null);
    try {
      const parsed = JSON.parse(rawInput);
      setFormatted(JSON.stringify(parsed));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
    }
  };

  const handleCopy = () => {
    if (!formatted) return;
    navigator.clipboard.writeText(formatted);
  };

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

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600">
            <CodeBracketSquareIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              API Response Formatter – Pretty Print JSON Online
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Format or minify JSON (pretty-print or compact)—no signup.
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Paste an API response and <strong>pretty-print JSON</strong> or minify it for debugging.
          Need more free utilities? See the{" "}
          <Link
            href="/blog/productivity-tools-guide"
            className="text-violet-600 underline underline-offset-2 hover:text-violet-700 dark:text-violet-400"
          >
            free online productivity tools guide
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="api-response-formatter"
          linkClassName="text-violet-600 dark:text-violet-400 underline underline-offset-2 hover:text-violet-700"
        />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">
              JSON input
            </label>
            <textarea
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              className="w-full min-h-[200px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 font-mono text-sm"
              placeholder="Paste API response or JSON..."
              spellCheck={false}
            />
          </div>
          <div className="flex gap-4 flex-wrap">
            <Button onClick={handleFormat} className="gap-2">
              <CodeBracketSquareIcon className="h-4 w-4" />
              Format (pretty)
            </Button>
            <Button variant="outline" onClick={handleMinify} className="gap-2">
              Minify
            </Button>
          </div>
          {error && (
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          )}
          {formatted && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Output
                </label>
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  Copy
                </Button>
              </div>
              <pre className="w-full min-h-[120px] max-h-[400px] overflow-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 font-mono text-sm whitespace-pre-wrap break-all">
                {formatted}
              </pre>
            </div>
          )}
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">FAQ</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200 dark:border-slate-700 p-4"
              >
                <h3 className="font-semibold text-slate-900 dark:text-white">{item.q}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
