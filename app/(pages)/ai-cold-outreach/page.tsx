"use client";

import { useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "What is an AI cold outreach email generator?",
    a: "An AI cold outreach email generator (also called a free cold email writer or cold outreach drafter) turns a short brief about your offer and audience into a draft cold email you can edit. This free tool runs in the browser—no signup.",
  },
  {
    q: "How do I write a strong cold outreach email?",
    a: "Lead with a specific opener, state a clear value proposition, and end with a low-friction call to action. Keep the message short and honest. For frameworks, templates, and a pre-send checklist, see the free guide on how to write a cold outreach email.",
  },
  {
    q: "Is the AI cold outreach writer free?",
    a: "Yes. Drafting cold outreach emails on this page is free with no signup or subscription required.",
  },
  {
    q: "Should I send AI-generated cold emails without editing?",
    a: "No. Treat AI output as a first draft. Verify every claim, personalize the opener, and match your real offer before you send.",
  },
  {
    q: "Can I pair this with a subject line generator?",
    a: "Yes. Draft the body here, then generate subject line options with the free AI email subject line generator—or read how to write email subject lines for practical formulas.",
  },
];

export default function AIColdOutreachPage() {
  const [prompt, setPrompt] = useState(
    "I run a B2B SaaS for HR onboarding. I'm reaching out to HR directors at mid-size companies to offer a free trial. Keep it under 120 words."
  );
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    const trimmed = prompt.trim();
    if (!trimmed) {
      setError("Please describe your outreach context.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult("");

    try {
      const res = await fetch("/api/ai-cold-outreach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to generate outreach");
        return;
      }
      if (data.text) {
        setResult(data.text);
      } else {
        setError("No outreach was generated.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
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

      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="size-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600">
            <SparklesIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              AI Cold Outreach Email Generator – Free Cold Email Writer
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free AI cold outreach drafter—describe your offer and audience; get a short email draft.
              No signup.
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Use this free <strong>AI cold outreach email generator</strong> (also a{" "}
          <strong>free cold email writer</strong> / cold outreach drafter) to turn a short brief into a
          personalized draft. For frameworks, illustrative templates, and a checklist, read{" "}
          <Link
            href="/blog/how-to-write-a-cold-outreach-email"
            className="text-emerald-600 underline underline-offset-2 hover:text-emerald-700 dark:text-emerald-400"
          >
            how to write a cold outreach email
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="ai-cold-outreach"
          linkClassName="text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:text-emerald-700"
        />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt">
              Context (who you are, what you offer, who you’re reaching out to)
            </Label>
            <textarea
              id="prompt"
              className="w-full min-h-[140px] rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              placeholder="e.g. I'm a freelance designer. I want to cold email marketing managers at e-commerce brands to offer landing page design. Keep it casual and under 100 words."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <Button onClick={handleSubmit} disabled={isLoading} className="gap-2">
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <SparklesIcon className="h-4 w-4" />
                Generate cold outreach
              </>
            )}
          </Button>

          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}

          {result && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Email draft
              </p>
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800/50 p-4">
                <pre className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap font-sans">
                  {result}
                </pre>
              </div>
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

        <div className="mt-10 border-t border-slate-200 dark:border-slate-700 pt-8">
          <h2 className="text-xl font-bold mb-4">Related free tools</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/ai-email-subject-line"
                className="text-emerald-600 underline underline-offset-2 hover:text-emerald-700 dark:text-emerald-400"
              >
                AI email subject line generator
              </Link>{" "}
              — concise subject line ideas for outreach
            </li>
            <li>
              <Link
                href="/linkedin-headline-combiner"
                className="text-emerald-600 underline underline-offset-2 hover:text-emerald-700 dark:text-emerald-400"
              >
                LinkedIn headline combiner
              </Link>{" "}
              — clear profile headlines before you connect
            </li>
            <li>
              <Link
                href="/blog/how-to-write-a-cold-outreach-email"
                className="text-emerald-600 underline underline-offset-2 hover:text-emerald-700 dark:text-emerald-400"
              >
                How to write a cold outreach email
              </Link>{" "}
              — frameworks, templates, checklist
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
