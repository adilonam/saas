"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ClockIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

type Mode = "elapsed" | "combine";

function parseDate(value: string): Date | null {
  if (!value.trim()) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function parseTime(value: string): number {
  const match = String(value).trim().match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/);
  if (!match) return 0;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  const s = match[3] != null ? parseInt(match[3], 10) : 0;
  if (h < 0 || h > 23 || m < 0 || m > 59 || s < 0 || s > 59) return 0;
  return h * 3600 + m * 60 + s;
}

function dateTimeToMs(dateStr: string, timeStr: string): number | null {
  const d = parseDate(dateStr);
  if (!d) return null;
  const sec = parseTime(timeStr);
  const t = new Date(d);
  t.setHours(0, 0, 0, 0);
  return t.getTime() + sec * 1000;
}

function formatDuration(totalSeconds: number): string {
  const SEC_PER_DAY = 24 * 3600;
  const days = Math.floor(totalSeconds / SEC_PER_DAY);
  const rest = Math.floor(totalSeconds % SEC_PER_DAY);
  const h = Math.floor(rest / 3600);
  const m = Math.floor((rest % 3600) / 60);
  const s = rest % 60;
  const parts: string[] = [];
  if (days) parts.push(`${days} day${days !== 1 ? "s" : ""}`);
  if (h) parts.push(`${h} hour${h !== 1 ? "s" : ""}`);
  if (m) parts.push(`${m} min${m !== 1 ? "s" : ""}`);
  if (s || parts.length === 0) parts.push(`${s} sec${s !== 1 ? "s" : ""}`);
  return parts.join(", ");
}

function getTodayStr(): string {
  const d = new Date();
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}

interface DurationRow {
  id: string;
  hours: string;
  minutes: string;
  seconds: string;
  label: string;
}

function emptyRow(): DurationRow {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    hours: "0",
    minutes: "0",
    seconds: "0",
    label: "",
  };
}

const FAQ_ITEMS = [
  {
    q: "What is a date & time duration calculator?",
    a: "A date & time duration calculator measures the span between a start date-time and an end date-time (elapsed duration), or totals known lengths when you add and subtract hours and minutes. This free tool does both in the browser.",
  },
  {
    q: "What can this time calculator do?",
    a: "It is a free date & time duration calculator, elapsed time calculator, and hours calculator with two modes: elapsed / time since between two date-times, and add/combine durations (hours, minutes, seconds).",
  },
  {
    q: "How do I calculate elapsed time or time since a past clock?",
    a: "Use Elapsed / time period mode. Enter the start date and time and the end date and time (or “now” as the end). The result is days, hours, minutes, and seconds—the same idea as a time since calculator.",
  },
  {
    q: "What is a time period calculator?",
    a: "A time period calculator measures the span between a start and end clock (elapsed duration). Use Elapsed / time period mode, set both dates and times, and read the result in days, hours, minutes, and seconds.",
  },
  {
    q: "How do I add and subtract hours and minutes?",
    a: "Convert each time to minutes (hours × 60 + minutes), add or subtract the totals, then convert back—carry or borrow when minutes go past 59 or below 0. The Add / combine durations mode does the addition for you; for subtraction walkthroughs see how to add and subtract time.",
  },
  {
    q: "How do I calculate elapsed time that crosses midnight?",
    a: "Use Elapsed / time period and set the end date to the next calendar day (for example start 22:30 on day 1 and end 01:15 on day 2). That yields 2 hours 45 minutes. Do not subtract wall-clock times as if they were on the same day when the end is after midnight.",
  },
  {
    q: "What is the difference between elapsed time and combining durations?",
    a: "Elapsed time needs a start and end clock time. Combining durations adds lengths you already know (for example three video clips) without needing wall-clock start/end.",
  },
  {
    q: "How do I convert hours and minutes to decimal hours?",
    a: "Decimal hours = hours + (minutes ÷ 60). Example: 2h 30m = 2.5 hours; 1h 45m = 1.75 hours. Multiply the fractional part by 60 to return to minutes.",
  },
  {
    q: "How do I calculate duration across different time zones?",
    a: "The elapsed mode uses your local time zone. Convert one of the times to your local zone first, or enter the wall-clock times you actually experienced if you want local elapsed time. For planning across zones, try the timezone meeting planner.",
  },
  {
    q: "Is this date & time duration calculator free?",
    a: "Yes. It runs in your browser with no signup or payment.",
  },
];

export default function DurationCalculatorPage() {
  const today = getTodayStr();
  const [mode, setMode] = useState<Mode>("elapsed");
  const [startDate, setStartDate] = useState(today);
  const [startTime, setStartTime] = useState("09:00");
  const [endDate, setEndDate] = useState(today);
  const [endTime, setEndTime] = useState("17:30");
  const [rows, setRows] = useState<DurationRow[]>([
    { ...emptyRow(), hours: "0", minutes: "12", seconds: "30", label: "Clip A" },
    { ...emptyRow(), hours: "0", minutes: "8", seconds: "45", label: "Clip B" },
  ]);

  const durationResult = useMemo(() => {
    const startMs = dateTimeToMs(startDate, startTime);
    const endMs = dateTimeToMs(endDate, endTime);
    if (startMs == null || endMs == null) return null;
    const diffMs = endMs - startMs;
    if (diffMs < 0) return null;
    return Math.floor(diffMs / 1000);
  }, [startDate, startTime, endDate, endTime]);

  const combinedSeconds = useMemo(() => {
    return rows.reduce((sum, row) => {
      const h = Math.max(0, parseInt(row.hours, 10) || 0);
      const m = Math.max(0, parseInt(row.minutes, 10) || 0);
      const s = Math.max(0, parseInt(row.seconds, 10) || 0);
      return sum + h * 3600 + m * 60 + s;
    }, 0);
  }, [rows]);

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
          <div className="size-12 rounded-2xl bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center text-cyan-600">
            <ClockIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Date &amp; Time Duration Calculator – Elapsed Time &amp; Hours
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free date &amp; time duration calculator—elapsed time, time since, and add/subtract
              hours and minutes. No signup.
            </p>
          </div>
        </div>

        <p className="mb-8 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          Use this free <strong>date &amp; time duration calculator</strong> (also an{" "}
          <strong>elapsed time calculator</strong>, <strong>time since calculator</strong>, and{" "}
          <strong>hours calculator</strong>) to measure the span between two clocks, find time since
          a past date-time, or add and subtract hours and minutes. Project length in calendar vs
          business days:{" "}
          <Link
            href="/blog/how-to-calculate-project-duration"
            className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700"
          >
            how to calculate project duration
          </Link>
          . Elapsed time walkthrough (same-day, overnight, multi-day):{" "}
          <Link
            href="/blog/how-to-calculate-elapsed-time"
            className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700"
          >
            how to calculate elapsed time
          </Link>
          . Calculate duration between dates:{" "}
          <Link
            href="/blog/how-to-calculate-duration-between-dates"
            className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700"
          >
            how to calculate the duration between two dates and times
          </Link>
          . Step-by-step add/subtract (carrying, borrowing, midnight):{" "}
          <Link
            href="/blog/how-to-add-and-subtract-time"
            className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700"
          >
            how to add and subtract time
          </Link>
          .
        </p>

        <ToolGuideLinks toolPath="time-calculator" linkClassName="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700" />

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            onClick={() => setMode("elapsed")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              mode === "elapsed"
                ? "bg-cyan-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            Elapsed / time period
          </button>
          <button
            type="button"
            onClick={() => setMode("combine")}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              mode === "combine"
                ? "bg-cyan-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
            }`}
          >
            Add / combine durations
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          {mode === "elapsed" ? (
            <>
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
                <Label htmlFor="start-time">Start time</Label>
                <Input
                  id="start-time"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="rounded-xl h-11 font-mono"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-date">End date</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="rounded-xl h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-time">End time</Label>
                <Input
                  id="end-time"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="rounded-xl h-11 font-mono"
                />
              </div>

              {durationResult != null && (
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                    Elapsed time / period
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {formatDuration(durationResult)}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    Total seconds: {durationResult.toLocaleString()}
                  </p>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Add hours, minutes, and seconds for each segment—useful for summing video lengths,
                test durations, or session blocks into one total.
              </p>
              <div className="space-y-4">
                {rows.map((row, index) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-2 sm:grid-cols-12 gap-3 items-end border-b border-slate-200 dark:border-slate-700 pb-4"
                  >
                    <div className="col-span-2 sm:col-span-3 space-y-1">
                      <Label htmlFor={`label-${row.id}`} className="text-xs">
                        Label (optional)
                      </Label>
                      <Input
                        id={`label-${row.id}`}
                        placeholder={`Duration ${index + 1}`}
                        value={row.label}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, label: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <Label htmlFor={`h-${row.id}`} className="text-xs">
                        Hours
                      </Label>
                      <Input
                        id={`h-${row.id}`}
                        type="number"
                        min={0}
                        value={row.hours}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, hours: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <Label htmlFor={`m-${row.id}`} className="text-xs">
                        Minutes
                      </Label>
                      <Input
                        id={`m-${row.id}`}
                        type="number"
                        min={0}
                        value={row.minutes}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, minutes: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <Label htmlFor={`s-${row.id}`} className="text-xs">
                        Seconds
                      </Label>
                      <Input
                        id={`s-${row.id}`}
                        type="number"
                        min={0}
                        value={row.seconds}
                        onChange={(e) =>
                          setRows((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, seconds: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-xl h-11"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-3 flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="rounded-xl"
                        disabled={rows.length <= 1}
                        onClick={() => setRows((prev) => prev.filter((r) => r.id !== row.id))}
                        aria-label="Remove duration"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                type="button"
                variant="outline"
                className="gap-2"
                onClick={() => setRows((prev) => [...prev, emptyRow()])}
              >
                <PlusIcon className="h-4 w-4" />
                Add duration
              </Button>
              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Combined duration</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">
                  {formatDuration(combinedSeconds)}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                  Total seconds: {combinedSeconds.toLocaleString()}
                </p>
              </div>
            </>
          )}
        </div>

        {/* How It Works Section */}
        <div className="mt-12 prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">
            How to Use This Time Calculator
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            A <strong>time calculator</strong> answers two common questions: how long is the gap
            between two clocks (<strong>elapsed time / duration</strong>), and what do several
            hours-and-minutes lengths add up to (<strong>add and subtract time</strong>). Pick{" "}
            <strong>Elapsed / time period</strong> for start→end, or{" "}
            <strong>Add / combine durations</strong> when you already know each segment.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Elapsed time formula</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Both dates convert to timestamps; the calculator subtracts start from end and formats
            days, hours, minutes, and seconds:
          </p>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4">
            Duration = End DateTime − Start DateTime
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Adding hours and minutes</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Convert each duration to seconds (or minutes), sum, then convert back—carry when minutes
            reach 60:
          </p>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4">
            Total = Σ (hours×3600 + minutes×60 + seconds)
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Worked examples</h3>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2 text-slate-900 dark:text-white">
              Example 1: Same-day elapsed time
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>
                <strong>Start:</strong> 09:15
              </li>
              <li>
                <strong>End:</strong> 14:50
              </li>
              <li>
                <strong>Duration:</strong> 5 hours, 35 minutes (335 minutes)
              </li>
            </ul>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2 text-slate-900 dark:text-white">
              Example 2: Crossing midnight
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>
                <strong>Start:</strong> Day 1 at 22:30
              </li>
              <li>
                <strong>End:</strong> Day 2 at 01:15
              </li>
              <li>
                <strong>Duration:</strong> 2 hours, 45 minutes (from 22:30 to midnight is 1h 30m; midnight
                to 01:15 is 1h 15m)
              </li>
            </ul>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Set the end date to the next day in Elapsed mode so the overnight span is counted correctly.
            </p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2 text-slate-900 dark:text-white">
              Example 3: Add / combine durations (video lengths)
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>Clip A: 12 min 30 sec = 750 seconds</li>
              <li>Clip B: 8 min 45 sec = 525 seconds</li>
              <li>
                Combined: 1,275 seconds = <strong>21 minutes, 15 seconds</strong>
              </li>
            </ul>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2 text-slate-900 dark:text-white">
              Example 4: Add hours and minutes by hand
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>3h 45m + 2h 30m → hours 5, minutes 75</li>
              <li>
                Carry 60 minutes → <strong>6 hours, 15 minutes</strong>
              </li>
            </ul>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2 text-slate-900 dark:text-white">
              Example 5: Hours calculator → decimal hours
            </p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-sm">
              <li>Shift length: 7h 45m</li>
              <li>
                Decimal hours = 7 + (45 ÷ 60) = <strong>7.75 hours</strong>
              </li>
            </ul>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Edge cases</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300">
            <li>
              <strong>Crossing midnight:</strong> Always set the correct end date; same-day clock
              subtraction fails when the end is after 00:00.
            </li>
            <li>
              <strong>End before start:</strong> Elapsed mode needs end ≥ start; swap the times or
              fix the date.
            </li>
            <li>
              <strong>DST:</strong> Elapsed mode uses browser calendar math (DST transitions in your
              zone). Combine mode is pure arithmetic on hours/minutes/seconds.
            </li>
            <li>
              <strong>Minutes ≥ 60 in a row:</strong> Enter them anyway—combine mode totals in
              seconds and formats the carry for you.
            </li>
          </ul>

          <h3 className="text-xl font-semibold mt-6 mb-3">Common use cases</h3>
          <ul className="space-y-2 text-slate-600 dark:text-slate-300">
            <li>
              <strong>Hours and minutes calculator:</strong> Sum shifts, study blocks, or workout
              segments
            </li>
            <li>
              <strong>Elapsed time / duration:</strong> Project windows, billable blocks, event length
            </li>
            <li>
              <strong>Video duration:</strong> Sum clip lengths before publishing
            </li>
            <li>
              <strong>Overnight work:</strong> Night shifts that cross midnight
            </li>
          </ul>
        </div>

        {/* FAQ Section */}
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

        {/* Related Tools & Guides */}
        <div className="mt-12 border-t border-slate-200 dark:border-slate-700 pt-8">
          <h2 className="text-xl font-bold mb-4">Related Tools &amp; Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/timezone-meeting-planner"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Time Zone Meeting Planner
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Find overlapping hours across time zones
              </p>
            </Link>
            <Link
              href="/age-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Age Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate exact age from date of birth
              </p>
            </Link>
            <Link
              href="/countdown-timer-generator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Countdown Timer Generator
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Live countdown to any future date and time
              </p>
            </Link>
            <Link
              href="/work-hours-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Work Hours Calculator
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate total work hours for payroll or timesheets
              </p>
            </Link>
            <Link
              href="/blog/how-to-calculate-project-duration"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Calculate Project Duration
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calendar days vs business days vs working hours—formulas, table, and FAQ
              </p>
            </Link>
            <Link
              href="/blog/how-to-calculate-duration-between-dates"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: Duration Between Two Dates and Times
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Calculate duration / hours between two dates—manual steps, spreadsheet formulas, FAQ
              </p>
            </Link>
            <Link
              href="/blog/how-to-add-and-subtract-time"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Add and Subtract Time
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Carrying, borrowing, crossing midnight, decimal hours, and worked examples
              </p>
            </Link>
            <Link
              href="/blog/how-to-calculate-work-hours"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Calculate Work Hours
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Start/end times, breaks, overnight shifts, and decimal hours
              </p>
            </Link>
            <Link
              href="/blog/how-to-schedule-meetings-across-time-zones"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-cyan-500 dark:hover:border-cyan-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: Schedule Meetings Across Time Zones
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Find overlap hours, avoid DST mistakes, and plan fair rotating slots
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
