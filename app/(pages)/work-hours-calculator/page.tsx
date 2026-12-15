"use client";

import { useMemo, useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ClockIcon, CalculatorIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "How do I calculate work hours from start and end time?",
    a: "Convert start and end to minutes past midnight, subtract start from end (add 24 hours if the shift crosses midnight), subtract unpaid break minutes, then convert net minutes to hours and minutes or decimal hours. This free work hours calculator does that arithmetic for you.",
  },
  {
    q: "How do I calculate hours worked with breaks?",
    a: "Gross span = end − start. Net worked = gross − unpaid break minutes. If the break is paid, leave break minutes at 0. Confirm your workplace rule for paid vs unpaid breaks.",
  },
  {
    q: "What are decimal hours?",
    a: "Decimal hours express minutes as a fraction of an hour (7h 30m = 7.50). Divide net minutes by 60. Spreadsheets and many payroll systems prefer this format.",
  },
  {
    q: "How are overnight shifts handled?",
    a: "If end is earlier than start on the clock, this calculator assumes the shift crossed midnight and adds 24 hours before subtracting. Example: 22:00 to 06:00 is 8 hours before breaks.",
  },
  {
    q: "Is this work hours calculator free?",
    a: "Yes. It runs in your browser with no signup or payment.",
  },
];

function parseTimeToMinutes(t: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim());
  if (!m) return null;
  const h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

function formatHoursMinutes(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60);
  const m = Math.round(totalMinutes % 60);
  return `${h}h ${m}m`;
}

export default function WorkHoursCalculatorPage() {
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("17:30");
  const [breakMinutes, setBreakMinutes] = useState("60");
  const [unlocked, setUnlocked] = useState(false);

  const result = useMemo(() => {
    const startM = parseTimeToMinutes(start);
    const endM = parseTimeToMinutes(end);
    const br = parseInt(breakMinutes, 10);
    if (startM === null || endM === null || !Number.isFinite(br) || br < 0) return null;
    let span = endM - startM;
    if (span < 0) span += 24 * 60;
    const net = span - br;
    if (net < 0) return null;
    const decimalHours = net / 60;
    return { netMinutes: net, decimalHours, span };
  }, [start, end, breakMinutes]);

  const handleCalculate = () => {
    setUnlocked(true);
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

      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="size-12 rounded-2xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center text-sky-600">
            <ClockIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Work Hours Calculator</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free work hours calculator—net hours from start, end, and unpaid break (overnight OK)
            </p>
          </div>
        </div>

        <p className="mb-8 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          Use this free <strong>work hours calculator</strong> to calculate hours worked with breaks from
          clock-in and clock-out times. For the formula, decimal hours, overnight shifts, and overtime
          checks, read{" "}
          <Link
            href="/blog/how-to-calculate-work-hours"
            className="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:text-sky-700"
          >
            how to calculate work hours
          </Link>
          .
        </p>

        <ToolGuideLinks toolPath="work-hours-calculator" linkClassName="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700" />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="start">Start time</Label>
              <Input
                id="start"
                type="time"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="rounded-xl h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end">End time</Label>
              <Input
                id="end"
                type="time"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="rounded-xl h-11"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="break">Break (minutes, unpaid)</Label>
            <Input
              id="break"
              type="number"
              min={0}
              step={1}
              inputMode="numeric"
              value={breakMinutes}
              onChange={(e) => setBreakMinutes(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>

          <Button onClick={handleCalculate} disabled={!result} className="gap-2">
            <CalculatorIcon className="h-4 w-4" />
            Calculate
          </Button>

          {result && unlocked && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-sm text-slate-500 dark:text-slate-400">Net working time</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                {formatHoursMinutes(result.netMinutes)}
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                {result.decimalHours.toFixed(2)} decimal hours
              </p>
            </div>
          )}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-6">
          If end is before start, we assume the shift crosses midnight (e.g. night shift).
        </p>

        <div className="mt-12 prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">How to Calculate Work Hours</h2>
          <p className="text-slate-600 dark:text-slate-300">
            This free <strong>work hours calculator</strong> measures net time worked from start and end
            clocks, minus unpaid break minutes. It suits timesheets, payroll-style spans, and freelance
            day logs.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Formula</h3>
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg font-mono text-sm my-4 not-prose space-y-1">
            <p>Gross minutes = End − Start (add 24h if overnight)</p>
            <p>Net minutes = Gross − Unpaid break minutes</p>
            <p>Decimal hours = Net minutes ÷ 60</p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">
            Worked Example (illustrative)
          </h3>
          <div className="bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: 09:00–17:30 with a 60-minute unpaid break</p>
            <ul className="space-y-1 text-slate-700 dark:text-slate-300">
              <li>Gross = 8 hours 30 minutes (510 minutes)</li>
              <li>Net = 510 − 60 = 450 minutes</li>
              <li>
                Work hours = <strong>7h 30m</strong> = <strong>7.50 decimal hours</strong>
              </li>
            </ul>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Illustrative example only—replace with your real clocks and break rules.
            </p>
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
              href="/time-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Time Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Add or subtract hours and minutes; calculate elapsed duration
              </p>
            </Link>
            <Link
              href="/hourly-to-salary"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Hourly to Salary Calculator
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Convert hourly pay to annual salary (and back)
              </p>
            </Link>
            <Link
              href="/timezone-meeting-planner"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Time Zone Meeting Planner
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Schedule across zones when calls span regions
              </p>
            </Link>
            <Link
              href="/blog/how-to-calculate-work-hours"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Calculate Work Hours
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Formula, breaks, decimal hours, overnight shifts, and overtime checks
              </p>
            </Link>
            <Link
              href="/blog/how-to-add-and-subtract-time"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50 sm:col-span-2"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Add and Subtract Time
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Carrying, borrowing, midnight crossing, and decimal hours
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
