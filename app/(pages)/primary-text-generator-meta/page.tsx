"use client";

import { useMemo, useState } from "react";
import { CalculatorIcon, ChartBarIcon } from "@heroicons/react/24/outline";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "What is a Meta ad primary text generator?",
    a: "A Meta ad primary text generator helps you plan Facebook and Instagram ad copy. This free tool estimates how many primary text variants you may need across funnel stages and audiences so you can prepare Facebook ad copy systematically.",
  },
  {
    q: "Is this a free Facebook ad copy generator?",
    a: "Yes. Use it free in your browser with no signup. It calculates a practical variant count from your funnel and audience inputs so you know how many Meta primary text options to draft.",
  },
  {
    q: "How does the primary text variant estimate work?",
    a: "Enter funnel stages and audiences. The calculator multiplies those counts by two to suggest a starting number of primary text variants—useful when you want coverage without guessing.",
  },
  {
    q: "What is Meta primary text in ads?",
    a: "Primary text is the main body copy above the media in Meta (Facebook/Instagram) ads. Planning enough variants helps you test angles without over-producing unused drafts.",
  },
  {
    q: "Where can I get help writing other short marketing copy?",
    a: "Try the free AI email subject line generator or the AI writing tools guide for related drafting workflows. Edit every draft so claims stay accurate.",
  },
];

function formatCount(n: number) {
  return Number.isFinite(n) ? String(Math.round(n)) : "0";
}

export default function PrimaryTextGeneratorMetaPage() {
  const [resultUnlocked, setResultUnlocked] = useState(false);
  const [values, setValues] = useState({ funnels: "", audiences: "" });

  const numericValues = useMemo(
    () => ({
      funnels: parseFloat(values.funnels) || 0,
      audiences: parseFloat(values.audiences) || 0,
    }),
    [values],
  );

  const variantCount = numericValues.funnels * numericValues.audiences * 2;
  const isReady = numericValues.funnels > 0 && numericValues.audiences > 0;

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
        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
            <ChartBarIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Meta Ad Primary Text Generator – Free Facebook Ad Copy Planner
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Estimate Meta primary text variants across funnels and audiences—no signup.
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Use this free <strong>Meta ad primary text generator</strong> as a{" "}
          <strong>Facebook ad copy</strong> planning helper: enter funnel stages and audiences to
          see how many primary text variants to draft. For related writing tips, see{" "}
          <Link
            href="/blog/how-to-write-email-subject-lines"
            className="text-indigo-600 underline underline-offset-2 hover:text-indigo-700 dark:text-indigo-400"
          >
            how to write email subject lines
          </Link>{" "}
          or the{" "}
          <Link
            href="/blog/ai-writing-tools-guide"
            className="text-indigo-600 underline underline-offset-2 hover:text-indigo-700 dark:text-indigo-400"
          >
            AI writing tools guide
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="primary-text-generator-meta"
          linkClassName="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
        />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="funnels">Funnel stages</Label>
              <Input
                id="funnels"
                type="text"
                inputMode="decimal"
                placeholder="3"
                value={values.funnels}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    funnels: e.target.value.replace(/[^0-9.]/g, ""),
                  }))
                }
                className="rounded-xl h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="audiences">Audiences</Label>
              <Input
                id="audiences"
                type="text"
                inputMode="decimal"
                placeholder="4"
                value={values.audiences}
                onChange={(e) =>
                  setValues((prev) => ({
                    ...prev,
                    audiences: e.target.value.replace(/[^0-9.]/g, ""),
                  }))
                }
                className="rounded-xl h-11"
              />
            </div>
          </div>

          <div className="flex gap-4 pt-2">
            <Button
              onClick={() => setResultUnlocked(true)}
              disabled={!isReady}
              className="gap-2"
            >
              <CalculatorIcon className="h-4 w-4" />
              Calculate
            </Button>
          </div>

          {resultUnlocked && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <div className="rounded-xl bg-slate-100 dark:bg-slate-800/50 p-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Primary text variants
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatCount(variantCount)}
                </p>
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
      </div>
    </DashboardLayout>
  );
}
