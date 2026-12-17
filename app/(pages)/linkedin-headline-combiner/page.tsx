"use client";

import { useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LinkIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";
import { useSubscribedToolAccess } from "@/hooks/useSubscribedToolAccess";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

/** LinkedIn Talent Blog states profile headlines allow 220 characters. */
const MAX_LEN = 220;

const FAQ_ITEMS = [
  {
    q: "What is a LinkedIn headline combiner or generator?",
    a: "A LinkedIn headline combiner (or LinkedIn headline generator) helps you assemble role, specialty, and proof into one profile headline. This free tool joins your segments locally and can optionally polish wording with AI under your constraints—you still verify every claim.",
  },
  {
    q: "How long can a LinkedIn headline be?",
    a: "LinkedIn’s Talent Blog states you get 220 characters for a profile headline. This tool counts toward that ceiling. Put the most important words first; some LinkedIn surfaces show a shorter preview.",
  },
  {
    q: "How do I write a strong LinkedIn headline?",
    a: "Use a simple formula: role + specialty or audience + one honest proof or scope. Avoid buzzword stacks and invented metrics. See the free guide on how to write a LinkedIn headline for formulas and illustrative examples.",
  },
  {
    q: "Is the LinkedIn headline combiner free?",
    a: "Yes. Combining segments and optional AI polish on this page are free with no signup required.",
  },
  {
    q: "Should my headline match my job title exactly?",
    a: "Not always. Your experience section can keep the official title while the headline adds focus and proof. Do not claim titles, employers, or results you cannot defend.",
  },
];

export default function LinkedInHeadlineCombinerPage() {
  const { assertAccess } = useSubscribedToolAccess("/linkedin-headline-combiner");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [sep, setSep] = useState(" | ");
  const [constraints, setConstraints] = useState(
    "Keep under 220 characters. No emojis unless I add them in segments.",
  );
  const [combined, setCombined] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buildLocal = () => {
    const parts = [a, b, c].map((s) => s.trim()).filter(Boolean);
    if (parts.length === 0) {
      setError("Add at least one segment.");
      return "";
    }
    const out = parts.join(sep || " ");
    setCombined(out);
    if (out.length > MAX_LEN) {
      setError(
        `Headline is ${out.length} characters (LinkedIn allows ${MAX_LEN} per LinkedIn’s Talent Blog). Trim or shorten segments.`,
      );
    } else {
      setError(null);
    }
    return out;
  };

  const handleCombine = () => {
    if (!assertAccess()) return;
    buildLocal();
  };

  const handlePolishAi = async () => {
    if (!assertAccess()) return;
    const draft = combined.trim() || buildLocal();
    if (!draft) return;

    setAiLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai-linkedin-headline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft, constraints: constraints.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "AI request failed");
        return;
      }
      setCombined(data.text ?? "");
    } catch {
      setError("Something went wrong.");
    } finally {
      setAiLoading(false);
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

      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 dark:bg-sky-900/30">
            <LinkIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              LinkedIn Headline Combiner – Free LinkedIn Headline Generator
            </h1>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Free LinkedIn headline generator—merge role, specialty, and proof into one clear line.
              No signup.
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Use this free <strong>LinkedIn headline combiner</strong> (also called a{" "}
          <strong>LinkedIn headline generator</strong>) to assemble a profile headline from real
          segments. For formulas,{" "}
          <strong>LinkedIn headline examples</strong>, and common mistakes, read{" "}
          <Link
            href="/blog/how-to-write-a-linkedin-headline"
            className="text-sky-600 underline underline-offset-2 hover:text-sky-700 dark:text-sky-400"
          >
            how to write a LinkedIn headline
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="linkedin-headline-combiner"
          linkClassName="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:text-sky-700"
        />

        <div className="grid gap-4 sm:grid-cols-1 rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8">
          <div className="space-y-2">
            <Label htmlFor="seg-a">Segment 1 (role)</Label>
            <Input
              id="seg-a"
              value={a}
              onChange={(e) => setA(e.target.value)}
              placeholder="e.g. Staff Engineer"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="seg-b">Segment 2 (specialty)</Label>
            <Input
              id="seg-b"
              value={b}
              onChange={(e) => setB(e.target.value)}
              placeholder="e.g. Distributed systems"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="seg-c">Segment 3 (proof or scope, optional)</Label>
            <Input
              id="seg-c"
              value={c}
              onChange={(e) => setC(e.target.value)}
              placeholder="e.g. Building reliable checkout services"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sep">Separator</Label>
            <Input id="sep" value={sep} onChange={(e) => setSep(e.target.value)} placeholder=" | " />
          </div>
          <div className="space-y-2">
            <Label htmlFor="constraints">AI constraints (optional)</Label>
            <textarea
              id="constraints"
              className="w-full min-h-[72px] rounded-lg border border-input bg-background px-3 py-2 text-sm"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <Button type="button" onClick={handleCombine} className="gap-2">
              <LinkIcon className="h-4 w-4" />
              Combine headline
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handlePolishAi}
              disabled={aiLoading || (!a.trim() && !b.trim() && !c.trim() && !combined.trim())}
              className="gap-2"
            >
              {aiLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Polishing…
                </>
              ) : (
                <>
                  <SparklesIcon className="h-4 w-4" />
                  Polish with AI
                </>
              )}
            </Button>
          </div>

          {combined && (
            <div className="space-y-2 rounded-lg border border-input bg-muted/40 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">Result</p>
                <span className="text-xs text-muted-foreground">
                  {combined.length} / {MAX_LEN}
                </span>
              </div>
              <p className="text-sm whitespace-pre-wrap">{combined}</p>
            </div>
          )}

          {error && (
            <p className="text-sm text-destructive" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="prose prose-slate dark:prose-invert max-w-none mt-8">
          <h2 className="text-2xl font-bold mb-4">How to Build a LinkedIn Headline</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Enter your role, specialty, and one honest proof or scope. Combine locally, then optionally
            polish with AI. Confirm the character count against LinkedIn’s 220-character headline ceiling
            (stated on LinkedIn’s Talent Blog) before you paste into LinkedIn.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Simple LinkedIn headline formula</h3>
          <p className="text-slate-600 dark:text-slate-300">
            <code>Role | Specialty | Proof</code> — or{" "}
            <code>I help [audience] [outcome]</code>. Clarity beats keyword stuffing. For more formulas
            and illustrative examples by role, see{" "}
            <Link
              href="/blog/how-to-write-a-linkedin-headline"
              className="text-sky-600 underline underline-offset-2"
            >
              how to write a LinkedIn headline
            </Link>
            .
          </p>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">FAQ</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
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
                href="/ai-resume-bullet"
                className="text-sky-600 underline underline-offset-2 hover:text-sky-700 dark:text-sky-400"
              >
                Resume bullet point generator
              </Link>{" "}
              — achievement-focused resume bullets
            </li>
            <li>
              <Link
                href="/ai-cold-outreach"
                className="text-sky-600 underline underline-offset-2 hover:text-sky-700 dark:text-sky-400"
              >
                AI cold outreach writer
              </Link>{" "}
              — personalized outreach drafts
            </li>
            <li>
              <Link
                href="/blog/how-to-write-a-linkedin-headline"
                className="text-sky-600 underline underline-offset-2 hover:text-sky-700 dark:text-sky-400"
              >
                How to write a LinkedIn headline
              </Link>{" "}
              — formulas, examples, FAQ
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}
