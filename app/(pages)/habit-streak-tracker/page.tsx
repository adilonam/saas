"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FireIcon, CalculatorIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

function parseDate(value: string): Date | null {
  if (!value.trim()) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function toDateKey(d: Date): string {
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

function daysBetween(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

const FAQ_ITEMS = [
  {
    q: "What is a habit streak tracker?",
    a: "A habit streak tracker counts consecutive days you completed a habit. This free tool uses your start date and optional last-completed date to show whether the streak is still active or broken—no account required.",
  },
  {
    q: "How do I track habits online for free?",
    a: "Enter the day you started the habit and the last day you completed it. Leave last completed empty to assume today. The habit streak tracker shows the current streak or how many days since the last completion.",
  },
  {
    q: "When is a streak considered broken?",
    a: "If more than one calendar day has passed since your last completed date, this tool treats the streak as broken and shows days since last completion. Completing the habit again starts a new count from that day.",
  },
  {
    q: "Does this habit tracker save my data?",
    a: "No. Dates stay in your browser session only. Nothing is uploaded or stored on a server. Bookmark the page and re-enter dates when you return, or keep a simple note of your start date.",
  },
  {
    q: "Is the habit streak tracker free?",
    a: "Yes. Streak tracking here is free with no signup or subscription.",
  },
];

export default function HabitStreakTrackerPage() {
  const [habitName, setHabitName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [lastCompletedDate, setLastCompletedDate] = useState("");
  const [resultUnlocked, setResultUnlocked] = useState(false);

  const handleSubmit = () => {
    setResultUnlocked(true);
  };

  const streakInfo = useMemo(() => {
    const start = parseDate(startDate);
    const last = lastCompletedDate.trim() ? parseDate(lastCompletedDate) : null;
    const today = new Date();
    if (!start || start > today) return null;
    const lastOrToday = last && last <= today ? last : today;
    if (lastOrToday < start) return null;
    const streakDays = daysBetween(start, lastOrToday) + 1;
    const daysAgo = daysBetween(lastOrToday, today);
    const isBroken = daysAgo > 1;
    return {
      streakDays,
      lastCompleted: lastOrToday,
      isBroken,
      currentStreak: isBroken ? 0 : streakDays,
      daysSinceLast: daysBetween(lastOrToday, today),
    };
  }, [startDate, lastCompletedDate]);

  const hasValidInput = !!parseDate(startDate);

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
          <div className="size-12 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600">
            <FireIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Habit Streak Tracker – Free Online Streak Tracking
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free habit streak tracker—see your current streak from start and last completed dates
            </p>
          </div>
        </div>

        <p className="mb-8 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          Use this free <strong>habit streak tracker</strong> for simple{" "}
          <strong>streak tracking</strong> without an app account. Enter when you started and when
          you last completed the habit. Practical guide:{" "}
          <Link
            href="/blog/how-to-track-a-habit-streak"
            className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800"
          >
            how to track a habit streak (and keep it going)
          </Link>
          .
        </p>

        <ToolGuideLinks toolPath="habit-streak-tracker" linkClassName="text-teal-600 dark:text-teal-400 underline underline-offset-2 hover:text-teal-700" />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="habit-name">Habit name (optional)</Label>
            <Input
              id="habit-name"
              type="text"
              placeholder="e.g. Morning run"
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="start-date">Start date</Label>
            <Input
              id="start-date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="last-completed">Last completed date (optional)</Label>
            <Input
              id="last-completed"
              type="date"
              value={lastCompletedDate}
              onChange={(e) => setLastCompletedDate(e.target.value)}
              className="rounded-xl h-11"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Leave empty to assume you completed it today. If you missed a day, set the last day
              you did it.
            </p>
          </div>

          <div className="flex gap-4 pt-4">
            <Button onClick={handleSubmit} disabled={!hasValidInput} className="gap-2">
              <CalculatorIcon className="h-4 w-4" />
              Show streak
            </Button>
          </div>

          {streakInfo != null && hasValidInput && resultUnlocked && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
              {habitName.trim() && (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Habit:{" "}
                  <span className="font-medium text-slate-900 dark:text-white">{habitName}</span>
                </p>
              )}
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {streakInfo.isBroken
                  ? `Streak broken — ${streakInfo.daysSinceLast} day(s) since last`
                  : `${streakInfo.currentStreak} day streak`}
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                Started {startDate}. Last completed: {toDateKey(streakInfo.lastCompleted)}.
                {streakInfo.isBroken && " Log again to start a new streak."}
              </p>
            </div>
          )}
        </div>

        <div className="mt-12 prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">How Habit Streak Tracking Works</h2>
          <p className="text-slate-600 dark:text-slate-300">
            This free <strong>habit tracker online</strong> counts calendar days from your start
            date through your last completed day. If you completed the habit today or yesterday,
            the streak stays active. Missing more than one day breaks it.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Step-by-step</h3>
          <ol className="list-decimal pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Optionally name the habit (for your own clarity).</li>
            <li>Enter the start date—the first day you completed it.</li>
            <li>
              Enter the last completed date, or leave it blank to treat today as completed.
            </li>
            <li>Click <strong>Show streak</strong> to see the current count or a broken streak.</li>
          </ol>

          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4 not-prose">
            Streak days (active) = days from start → last completed + 1
            <br />
            Broken if days since last completed &gt; 1
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Illustrative example</h3>
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2 text-slate-900 dark:text-white">
              Example (illustrative only)
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>
                <strong>Habit:</strong> Write for 20 minutes
              </li>
              <li>
                <strong>Start:</strong> December 1, 2026
              </li>
              <li>
                <strong>Last completed:</strong> December 8, 2026
              </li>
              <li>
                <strong>If “today” were December 8:</strong> 8-day streak (Dec 1 through Dec 8)
              </li>
              <li>
                <strong>If “today” were December 10 and last completed Dec 8:</strong> streak
                broken — 2 days since last
              </li>
            </ul>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Numbers above are a walkthrough, not a claim about typical habit outcomes.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Tips to keep a streak going</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300">
            <li>
              <strong>Define “done” clearly</strong> (for example: 10 push-ups, not “work out”).
            </li>
            <li>
              <strong>Attach the habit to an existing routine</strong> (after coffee, before inbox).
            </li>
            <li>
              <strong>Track a related numeric goal</strong> with the{" "}
              <Link href="/goal-progress-tracker">goal progress tracker</Link> when the habit feeds
              a larger target (pages written, miles run).
            </li>
            <li>
              <strong>Missed a day?</strong> Restart without shame—log the new start date and keep
              going.
            </li>
          </ul>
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
              href="/goal-progress-tracker"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Goal Progress Tracker
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Track numeric progress toward a target
              </p>
            </Link>
            <Link
              href="/habit-chain-calendar"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Habit Chain Calendar
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Mark daily completions on a calendar chain
              </p>
            </Link>
            <Link
              href="/blog/how-to-track-a-habit-streak"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 transition-colors bg-white dark:bg-slate-800/50 sm:col-span-2"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Track a Habit Streak
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Practical streak tracking steps, an illustrative example, and FAQ
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
