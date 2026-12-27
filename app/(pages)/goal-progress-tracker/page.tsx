"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FlagIcon, CalculatorIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "How does the goal progress tracker work?",
    a: "Enter a numeric target and your current value. Progress % = (current ÷ target) × 100, capped at 100%. Remaining = target − current when current is below the target.",
  },
  {
    q: "Can I track savings, distance, or habit-related goals?",
    a: "Yes. Use any unit you like (currency, miles, pages, reps). For day-based streak tracking, use the habit streak tracker; use this page when the goal is a number toward a finish line.",
  },
  {
    q: "Is the goal progress tracker free?",
    a: "Yes. It runs in your browser with no signup.",
  },
];

export default function GoalProgressTrackerPage() {
  const [goalName, setGoalName] = useState("");
  const [targetValue, setTargetValue] = useState("");
  const [currentValue, setCurrentValue] = useState("");
  const [unit, setUnit] = useState("");
  const [resultUnlocked, setResultUnlocked] = useState(false);

  const handleSubmit = () => {
    setResultUnlocked(true);
  };

  const result = useMemo(() => {
    const target = parseFloat(targetValue) || 0;
    const current = parseFloat(currentValue) || 0;
    if (target <= 0) return null;
    const pct = Math.min(100, (current / target) * 100);
    const remaining = Math.max(0, target - current);
    return { pct, remaining, target, current };
  }, [targetValue, currentValue]);

  const hasValidInput =
    (parseFloat(targetValue) || 0) > 0 && (parseFloat(currentValue) || 0) >= 0;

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

      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="size-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
            <FlagIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Goal Progress Tracker – Free Progress Bar Calculator
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Track progress toward a numeric goal with a simple percentage bar
            </p>
          </div>
        </div>

        <p className="mb-8 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          Enter a target and current value to see percent complete. For 2027 resolutions and weekly
          actions, read{" "}
          <Link
            href="/blog/how-to-set-new-years-resolutions"
            className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700"
          >
            how to set New Year&apos;s resolutions
          </Link>
          . For day-based habits, pair this with the{" "}
          <Link
            href="/habit-streak-tracker"
            className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700"
          >
            habit streak tracker
          </Link>{" "}
          and{" "}
          <Link
            href="/blog/how-to-track-a-habit-streak"
            className="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700"
          >
            how to track a habit streak
          </Link>
          .
        </p>

        <ToolGuideLinks toolPath="goal-progress-tracker" linkClassName="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700" />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="goal-name">Goal name (optional)</Label>
            <Input
              id="goal-name"
              type="text"
              placeholder="e.g. Save for vacation"
              value={goalName}
              onChange={(e) => setGoalName(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="target">Target</Label>
              <Input
                id="target"
                type="number"
                min="0"
                step="any"
                placeholder="e.g. 10000"
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                className="rounded-xl h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="current">Current</Label>
              <Input
                id="current"
                type="number"
                min="0"
                step="any"
                placeholder="e.g. 4000"
                value={currentValue}
                onChange={(e) => setCurrentValue(e.target.value)}
                className="rounded-xl h-11"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="unit">Unit (optional)</Label>
            <Input
              id="unit"
              type="text"
              placeholder="e.g. $, miles, kg"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button onClick={handleSubmit} disabled={!hasValidInput} className="gap-2">
              <CalculatorIcon className="h-4 w-4" />
              Update progress
            </Button>
          </div>

          {result != null && hasValidInput && resultUnlocked && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-4">
              {goalName.trim() && (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Goal:{" "}
                  <span className="font-medium text-slate-900 dark:text-white">{goalName}</span>
                </p>
              )}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-300">
                    {result.pct.toFixed(1)}% complete
                  </span>
                  <span className="text-slate-500 dark:text-slate-400">
                    {result.current.toLocaleString()}
                    {unit ? ` ${unit}` : ""} / {result.target.toLocaleString()}
                    {unit ? ` ${unit}` : ""}
                  </span>
                </div>
                <div className="h-4 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-blue-500 dark:bg-blue-400 transition-all duration-500"
                    style={{ width: `${result.pct}%` }}
                  />
                </div>
              </div>
              {result.remaining > 0 && (
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  {result.remaining.toLocaleString()}
                  {unit ? ` ${unit}` : ""} left to reach your goal.
                </p>
              )}
              {result.pct >= 100 && (
                <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                  Goal reached!
                </p>
              )}
            </div>
          )}
        </div>

        <div className="mt-12 prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">How to Track Goal Progress</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Progress % = (current ÷ target) × 100. Pair numeric goals with day streaks when a daily
            habit feeds the number—see{" "}
            <Link href="/blog/how-to-track-a-habit-streak">how to track a habit streak</Link>.
          </p>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4 not-prose">
            Progress % = (Current ÷ Target) × 100
            <br />
            Remaining = max(0, Target − Current)
          </div>
        </div>

        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group bg-slate-50 dark:bg-slate-900/40 rounded-lg p-4 border border-slate-200 dark:border-slate-700"
              >
                <summary className="font-semibold cursor-pointer text-slate-900 dark:text-white">
                  {item.q}
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 dark:border-slate-700 pt-8">
          <h2 className="text-xl font-bold mb-4">Related Tools &amp; Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/habit-streak-tracker"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Habit Streak Tracker
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Count consecutive days for a daily habit
              </p>
            </Link>
            <Link
              href="/blog/how-to-track-a-habit-streak"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Track a Habit Streak
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Streak tracking steps, example, and FAQ
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
