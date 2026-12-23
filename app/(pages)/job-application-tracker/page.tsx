"use client";

import { useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ClipboardDocumentListIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useSubscribedToolAccess } from "@/hooks/useSubscribedToolAccess";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const STORAGE_KEY = "eprod:job-application-tracker";

const FAQ_ITEMS = [
  {
    q: "What is a free job application tracker?",
    a: "A free job application tracker helps you log companies, roles, stages, dates, and contacts while you job hunt. This tool stores rows in your browser and lets you export CSV—no signup.",
  },
  {
    q: "Do I need an account to track applications?",
    a: "No. Use this job application tracker with no signup or subscription. Data stays in your browser’s local storage until you clear it or export.",
  },
  {
    q: "Can I export my applications?",
    a: "Yes. Open the tracker, then use Export CSV to download your rows for spreadsheets or backups.",
  },
  {
    q: "How do I improve resume bullets for applications?",
    a: "Use the free AI resume bullet point generator and the guide on how to write resume bullet points for a clear action–task–result formula.",
  },
  {
    q: "What stages can I track?",
    a: "Built-in stages include Wishlist, Applied, Recruiter screen, Interview, Offer, Rejected, and Withdrawn—edit any row as your process changes.",
  },
];


export type AppRow = {
  id: string;
  company: string;
  role: string;
  stage: string;
  applied: string;
  contact: string;
  notes: string;
};

function newRow(): AppRow {
  return {
    id: crypto.randomUUID(),
    company: "",
    role: "",
    stage: "Applied",
    applied: "",
    contact: "",
    notes: "",
  };
}

function loadRows(): AppRow[] {
  if (typeof window === "undefined") return [newRow()];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [newRow()];
    const p = JSON.parse(raw) as AppRow[];
    return Array.isArray(p) && p.length ? p : [newRow()];
  } catch {
    return [newRow()];
  }
}

const STAGES = ["Wishlist", "Applied", "Recruiter screen", "Interview", "Offer", "Rejected", "Withdrawn"];

export default function JobApplicationTrackerPage() {
  const { assertAccess } = useSubscribedToolAccess("/job-application-tracker");
  const [unlocked, setUnlocked] = useState(false);
  const [rows, setRows] = useState<AppRow[]>([newRow()]);

  const writeStorage = (next: AppRow[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const handleOpen = () => {
    if (!assertAccess()) return;
    setRows(loadRows());
    setUnlocked(true);
  };

  const handleSave = () => {
    if (!assertAccess()) return;
    writeStorage(rows);
  };

  const exportCsv = () => {
    if (!assertAccess()) return;
    const header = ["company", "role", "stage", "applied", "contact", "notes"];
    const lines = [
      header.join(","),
      ...rows.map((r) =>
        [r.company, r.role, r.stage, r.applied, r.contact, r.notes]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(","),
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "job-applications.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const update = (id: string, field: keyof AppRow, value: string) => {
    setRows((prev) => {
      const next = prev.map((r) => (r.id === id ? { ...r, [field]: value } : r));
      writeStorage(next);
      return next;
    });
  };

  const add = () => {
    setRows((prev) => {
      const next = [...prev, newRow()];
      writeStorage(next);
      return next;
    });
  };

  const remove = (id: string) => {
    setRows((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((r) => r.id !== id);
      writeStorage(next);
      return next;
    });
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

      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Free Job Application Tracker – No Sign-Up
          </h1>
          <p className="mt-1 text-muted-foreground">
            Track companies, roles, interview stages, dates, and contacts in one simple table—stored
            in your browser, export CSV anytime. Free, no signup.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Strengthen applications with the{" "}
            <Link
              href="/ai-resume-bullet"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              AI resume bullet point generator
            </Link>{" "}
            and the guide{" "}
            <Link
              href="/blog/how-to-write-resume-bullet-points"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              how to write resume bullet points
            </Link>
            .
          </p>
        </div>

        <ToolGuideLinks toolPath="job-application-tracker" />

        {!unlocked ? (
          <Button type="button" onClick={handleOpen} className="gap-2">
            <ClipboardDocumentListIcon className="h-4 w-4" />
            Open tracker
          </Button>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="secondary" onClick={add} className="gap-2">
                <PlusIcon className="h-4 w-4" />
                Add row
              </Button>
              <Button type="button" onClick={handleSave}>
                Save to browser
              </Button>
              <Button type="button" variant="outline" onClick={exportCsv}>
                Export CSV
              </Button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-input">
              <table className="w-full min-w-[720px] text-sm">
                <thead>
                  <tr className="border-b border-input bg-muted/40 text-left">
                    <th className="p-2 font-medium w-36">Company</th>
                    <th className="p-2 font-medium w-36">Role</th>
                    <th className="p-2 font-medium w-32">Stage</th>
                    <th className="p-2 font-medium w-28">Applied</th>
                    <th className="p-2 font-medium w-36">Contact</th>
                    <th className="p-2 font-medium min-w-[140px]">Notes</th>
                    <th className="p-2 w-10" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="border-b border-input/80 align-top">
                      <td className="p-1">
                        <Input
                          className="h-8 text-xs"
                          value={r.company}
                          onChange={(e) => update(r.id, "company", e.target.value)}
                        />
                      </td>
                      <td className="p-1">
                        <Input
                          className="h-8 text-xs"
                          value={r.role}
                          onChange={(e) => update(r.id, "role", e.target.value)}
                        />
                      </td>
                      <td className="p-1">
                        <select
                          className="h-8 w-full rounded-md border border-input bg-background px-1 text-xs"
                          value={r.stage}
                          onChange={(e) => update(r.id, "stage", e.target.value)}
                        >
                          {STAGES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-1">
                        <Input
                          type="date"
                          className="h-8 text-xs"
                          value={r.applied}
                          onChange={(e) => update(r.id, "applied", e.target.value)}
                        />
                      </td>
                      <td className="p-1">
                        <Input
                          className="h-8 text-xs"
                          value={r.contact}
                          onChange={(e) => update(r.id, "contact", e.target.value)}
                        />
                      </td>
                      <td className="p-1">
                        <Input
                          className="h-8 text-xs"
                          value={r.notes}
                          onChange={(e) => update(r.id, "notes", e.target.value)}
                        />
                      </td>
                      <td className="p-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => remove(r.id)}
                          aria-label="Remove row"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted-foreground">
              Tip: use YYYY-MM-DD in Applied for sorting in spreadsheets.
            </p>
          </>
        )}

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
