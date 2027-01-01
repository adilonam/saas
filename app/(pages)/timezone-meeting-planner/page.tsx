"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlobeAltIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const COMMON_ZONES: { value: string; label: string }[] = [
  { value: "America/New_York", label: "New York" },
  { value: "America/Los_Angeles", label: "Los Angeles" },
  { value: "Europe/London", label: "London" },
  { value: "Europe/Paris", label: "Paris" },
  { value: "Asia/Tokyo", label: "Tokyo" },
  { value: "Asia/Singapore", label: "Singapore" },
  { value: "Australia/Sydney", label: "Sydney" },
  { value: "UTC", label: "UTC" },
];

const FAQ_ITEMS = [
  {
    q: "What is a time zone meeting planner or meeting scheduler for time zones?",
    a: "A time zone meeting planner (also called a time zone meeting scheduler or timezone scheduling tool) converts one proposed meeting moment into each participant’s local date and clock so you can judge fair overlap before sending invites. This free tool does that conversion in the browser.",
  },
  {
    q: "How is this different from an international or global meeting planner?",
    a: "An international / global meeting planner is the same idea with worldwide zones: add every city on the call, then read local clocks and calendar dates for one shared moment. This page is built for that global meeting planner workflow—including executive and leadership calls spanning several regions.",
  },
  {
    q: "Can I use this as an executive meeting planner?",
    a: "Yes. For executive or leadership meetings, enter the proposed slot, add each executive’s time zone, and check that no one lands in an unreasonable local hour before you send the invite. Rotate who takes early or late slots when overlap is thin.",
  },
  {
    q: "How do I schedule a meeting across time zones with this planner?",
    a: "Enter the proposed date and your local start time, add each participant’s time zone, then click Show times. You will see the same absolute moment in every zone—check that each local clock falls inside a reasonable work window before sending the invite.",
  },
  {
    q: "Can I use this as a meeting scheduler for time zones worldwide?",
    a: "Yes. Add IANA zones for every city or country on the call (for example New York, London, Tokyo, Sydney). Review both the local clock and the calendar date—worldwide meetings often cross the date line.",
  },
  {
    q: "What is the best time for a meeting across time zones?",
    a: "The best time is the fairest overlap for your specific zones and date. Convert each person’s availability to a shared reference (often UTC), find the intersection, then confirm local clocks. When overlap is thin, shorten the meeting or rotate who takes the early or late slot.",
  },
  {
    q: "Why should I use IANA zone names instead of EST or CST?",
    a: "Abbreviations collide (CST can mean different regions) and daylight saving changes labels. IANA IDs such as America/New_York or Asia/Kolkata stay unambiguous across seasons.",
  },
  {
    q: "How do daylight saving changes affect meeting planning?",
    a: "Relative offsets shift on transition dates, and some regions never observe daylight saving. Always verify the exact calendar date in this planner rather than reusing last month’s mental offset—especially for recurring invites.",
  },
  {
    q: "Is this time zone meeting planner free?",
    a: "Yes. It runs in your browser with no signup or payment.",
  },
];

function formatInZone(zone: string, date: Date): string {
  try {
    return date.toLocaleTimeString("en-US", {
      timeZone: zone,
      hour12: true,
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

function formatDateInZone(zone: string, date: Date): string {
  try {
    return date.toLocaleDateString("en-US", {
      timeZone: zone,
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
}

export default function TimezoneMeetingPlannerPage() {
  const [zones, setZones] = useState<string[]>(["America/New_York", "Europe/London"]);
  const [localTime, setLocalTime] = useState("09:00");
  const [localDate, setLocalDate] = useState(() => {
    const d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  });
  const [resultUnlocked, setResultUnlocked] = useState(false);

  const handleSubmit = () => {
    setResultUnlocked(true);
  };

  const baseDate = useMemo(() => {
    const [y, m, d] = localDate.split("-").map(Number);
    const [h, min] = localTime.split(":").map(Number);
    return new Date(y, (m ?? 1) - 1, d ?? 1, h ?? 0, min ?? 0, 0, 0);
  }, [localDate, localTime]);

  const addZone = () => setZones((z) => [...z, "UTC"]);
  const removeZone = (i: number) => setZones((z) => z.filter((_, j) => j !== i));
  const setZone = (i: number, value: string) =>
    setZones((z) => {
      const next = [...z];
      next[i] = value;
      return next;
    });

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

      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="size-12 rounded-2xl bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center text-sky-600">
            <GlobeAltIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Time Zone Meeting Planner &amp; Scheduler
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free international / global meeting planner—see every participant’s local clock for one
              shared moment.
            </p>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          <strong>Answer first:</strong> pick one proposed date and time, add each person’s time
          zone, then read the same absolute moment as local clocks—use that as your{" "}
          <strong>time zone meeting planner</strong> / <strong>time zone meeting scheduler</strong>{" "}
          check before you send invites. This free <strong>international meeting planner</strong>{" "}
          (also a <strong>global meeting planner</strong>,{" "}
          <strong>executive meeting planner</strong>, and <strong>timezone scheduling tool</strong>)
          works for multi-city teams and leadership calls across regions. Walkthrough:{" "}
          <Link
            href="/blog/how-to-schedule-meetings-across-time-zones"
            className="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:text-sky-700"
          >
            how to schedule meetings across time zones
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="timezone-meeting-planner"
          linkClassName="text-sky-600 dark:text-sky-400 underline underline-offset-2 hover:text-sky-700"
        />

        <div className="space-y-4 rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="local-date">Date</Label>
              <Input
                id="local-date"
                type="date"
                value={localDate}
                onChange={(e) => setLocalDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="local-time">Time (your local)</Label>
              <Input
                id="local-time"
                type="time"
                value={localTime}
                onChange={(e) => setLocalTime(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Time zones</Label>
              <Button type="button" variant="outline" size="sm" onClick={addZone} className="gap-1">
                <PlusIcon className="h-4 w-4" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {zones.map((zone, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <select
                    value={zone}
                    onChange={(e) => setZone(i, e.target.value)}
                    className="flex h-10 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {COMMON_ZONES.map((z) => (
                      <option key={z.value} value={z.value}>
                        {z.label} ({z.value})
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeZone(i)}
                    disabled={zones.length <= 1}
                    aria-label="Remove timezone"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Button onClick={handleSubmit} className="gap-2 w-full sm:w-auto">
            <GlobeAltIcon className="h-4 w-4" />
            Show times
          </Button>
        </div>

        {resultUnlocked && (
          <div className="rounded-xl border border-input bg-muted/30 p-6 space-y-3">
            <h2 className="text-lg font-medium flex items-center gap-2">
              <GlobeAltIcon className="h-5 w-5" />
              Same moment in each time zone
            </h2>
            <ul className="space-y-2">
              {zones.map((zone) => (
                <li key={zone} className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">{zone}</span>
                  <span className="font-medium text-right">
                    {formatDateInZone(zone, baseDate)} · {formatInZone(zone, baseDate)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12 prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">How to Schedule a Meeting Across Time Zones</h2>
          <p className="text-slate-600 dark:text-slate-300">
            A reliable approach is to treat the meeting as one absolute moment, then check each local
            clock. This free <strong>meeting planner for time zones</strong> does that conversion so you
            can judge whether a candidate time is a fair overlap before you send invites—whether the call
            is domestic multi-city or a fully international schedule.
          </p>

          <h3 className="text-xl font-semibold mt-6 mb-3">Steps</h3>
          <ol className="list-decimal pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Pick a date and a proposed local start time.</li>
            <li>Add every participant’s IANA time zone (prefer zone IDs over EST/CST abbreviations).</li>
            <li>Show times and read each local date and clock for the same moment.</li>
            <li>Nudge the start until every zone lands in a reasonable work window—or decide to rotate, shorten, or go async.</li>
          </ol>

          <h3 className="text-xl font-semibold mt-6 mb-3">Illustrative example</h3>
          <div className="bg-sky-50 dark:bg-sky-900/20 border border-sky-200 dark:border-sky-800 rounded-lg p-4 my-4 not-prose">
            <p className="font-semibold mb-2">Example: New York + London + Tokyo sync</p>
            <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
              Suppose you propose a late New York morning. London may see late afternoon, while Tokyo may
              see evening on the same calendar date—or the next morning depending on the exact hour.
              Always verify the <strong>date line</strong> in the results, not only the clock face.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Illustrative only—offsets change with daylight saving and local rules.
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-3">Daylight saving and UTC</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Memorized offsets break around daylight saving transitions and for regions that never change
            clocks. Re-check the exact meeting date here, and consider negotiating in UTC when chat
            threads get ambiguous—then convert back to local times for the invite.
          </p>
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
              href="/work-hours-calculator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Work Hours Calculator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Total work hours for timesheets and payroll-style spans
              </p>
            </Link>
            <Link
              href="/timezone-overlap-checker"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Timezone Overlap Checker</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Compare zones when hunting for workable overlap windows
              </p>
            </Link>
            <Link
              href="/countdown-timer-generator"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Countdown Timer Generator</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Create a shareable countdown to a launch or event
              </p>
            </Link>
            <Link
              href="/blog/how-to-schedule-meetings-across-time-zones"
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-500 transition-colors bg-white dark:bg-slate-800/50 sm:col-span-2"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                Guide: How to Schedule Meetings Across Time Zones
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Overlap hours, UTC reference, daylight saving pitfalls, and fair rotation tips
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
