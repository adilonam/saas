"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CalendarDaysIcon, CalculatorIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "How do I calculate exact age in years, months, and days?",
    a: "Enter a birth date and an optional “as of” date. This free age calculator subtracts calendar years, months, and days with month-length adjustments so you get an exact age breakdown—not just whole years.",
  },
  {
    q: "Is the age calculator free?",
    a: "Yes. Calculate age in your browser with no signup or subscription.",
  },
  {
    q: "Does it account for leap years?",
    a: "Yes for day-of-month math in the browser Date API. For leap-day birthdays and edge cases, see the guide on how to calculate age accurately.",
  },
  {
    q: "Can I calculate age as of a past or future date?",
    a: "Yes. Uncheck “Calculate age as of today” and pick any “as of” date on or after the birth date.",
  },
  {
    q: "How is this different from duration between two dates?",
    a: "Age is a calendar breakdown from a birth date. For hours or a raw duration between any two timestamps, use the time calculator and the guide on how to calculate duration between dates and times.",
  },
];

function parseDate(value: string): Date | null {
  if (!value.trim()) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function ageBetween(birth: Date, asOf: Date): { years: number; months: number; days: number } | null {
  if (asOf < birth) return null;
  let years = asOf.getFullYear() - birth.getFullYear();
  let months = asOf.getMonth() - birth.getMonth();
  let days = asOf.getDate() - birth.getDate();
  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

function daysBetween(from: Date, to: Date): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function nextBirthday(birth: Date, asOf: Date): Date | null {
  const next = new Date(asOf.getFullYear(), birth.getMonth(), birth.getDate());
  if (next <= asOf) next.setFullYear(next.getFullYear() + 1);
  return next;
}

export default function AgeCalculatorPage() {
  const today = useMemo(() => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }, []);

  const [birthDate, setBirthDate] = useState("");
  const [asOfDate, setAsOfDate] = useState(today);
  const [useToday, setUseToday] = useState(true);
  const [resultUnlocked, setResultUnlocked] = useState(false);

  const handleCalculate = () => {    setResultUnlocked(true);
  };

  const result = useMemo(() => {
    const birth = parseDate(birthDate);
    const asOf = useToday ? new Date() : parseDate(asOfDate);
    if (!birth || !asOf || asOf < birth) return null;
    const age = ageBetween(birth, asOf);
    if (!age) return null;
    const totalDays = daysBetween(birth, asOf);
    const next = nextBirthday(birth, asOf);
    const daysUntilNext = next ? daysBetween(asOf, next) : 0;
    return { age, totalDays, nextBirthday: next, daysUntilNext };
  }, [birthDate, asOfDate, useToday]);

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

      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="size-12 rounded-2xl bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center text-cyan-600">
            <CalendarDaysIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Age Calculator – Exact Age in Years, Months, Days
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
              Free age calculator—exact age in years, months, and days from a birth date
            </p>
          </div>
        </div>

        <p className="mb-8 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
          Enter a birth date to calculate exact age. For leap years, time zones, and worked examples,
          see{" "}
          <Link
            href="/blog/calculate-age-accurately"
            className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700"
          >
            how to calculate age accurately
          </Link>
          . For raw duration between two timestamps, see{" "}
          <Link
            href="/blog/how-to-calculate-duration-between-dates"
            className="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700"
          >
            how to calculate the duration between two dates and times
          </Link>
          .
        </p>

        <ToolGuideLinks toolPath="age-calculator" linkClassName="text-cyan-600 dark:text-cyan-400 underline underline-offset-2 hover:text-cyan-700" />

        <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="birth-date">Birth date</Label>
            <Input
              id="birth-date"
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <input
                id="use-today"
                type="checkbox"
                checked={useToday}
                onChange={(e) => setUseToday(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-600"
              />
              <Label htmlFor="use-today" className="cursor-pointer font-normal">
                Calculate age as of today
              </Label>
            </div>
            {!useToday && (
              <div className="space-y-2">
                <Label htmlFor="as-of-date">Age as of date</Label>
                <Input
                  id="as-of-date"
                  type="date"
                  value={asOfDate}
                  onChange={(e) => setAsOfDate(e.target.value)}
                  className="rounded-xl h-11"
                />
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <Button onClick={handleCalculate} disabled={!birthDate} className="gap-2">
              <CalculatorIcon className="h-4 w-4" />
              Calculate
            </Button>
          </div>

          {result && resultUnlocked && (
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">Age</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                {result.age.years} year{result.age.years !== 1 ? "s" : ""},{" "}
                {result.age.months} month{result.age.months !== 1 ? "s" : ""},{" "}
                {result.age.days} day{result.age.days !== 1 ? "s" : ""}
              </p>
              <div className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <p>Total days: {result.totalDays.toLocaleString()}</p>
                {result.nextBirthday && (
                  <p>
                    Next birthday in {result.daysUntilNext} day{result.daysUntilNext !== 1 ? "s" : ""}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-6">
          Enter your birth date to see your exact age. You can optionally set an &quot;as of&quot; date instead of today.
        </p>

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
