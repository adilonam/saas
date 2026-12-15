"use client";

import { useMemo, useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UserGroupIcon } from "@heroicons/react/24/outline";
import { useToolAccess } from "@/lib/use-tool-access";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function chunkIntoGroups(names: string[], groupCount: number): string[][] {
  if (groupCount < 1) return [];
  const groups: string[][] = Array.from({ length: groupCount }, () => []);
  names.forEach((n, i) => {
    groups[i % groupCount].push(n);
  });
  return groups;
}

const FAQ_ITEMS = [
  {
    q: "What is a team shuffler?",
    a: "A team shuffler (or random team generator) randomizes a list of names and splits them into a chosen number of groups. This free tool fills groups in round-robin order so sizes stay as even as possible.",
  },
  {
    q: "How do I split a group into random teams?",
    a: "Paste names (one per line or comma-separated), choose how many teams you want, then click Shuffle into groups. The tool shuffles the list and assigns people in order across the teams.",
  },
  {
    q: "What happens with an odd number of people?",
    a: "Round-robin fill means some teams get one extra person when the count does not divide evenly. That is usually fairer than leaving one team much smaller on purpose.",
  },
  {
    q: "Does this balance teams by skill?",
    a: "No. The shuffler is random and size-balanced only. If you need skill balance, seed stronger players across teams first, then shuffle the rest—or use a manual draft after reviewing the random split.",
  },
  {
    q: "Is the random team generator free?",
    a: "Yes. It runs in your browser with no signup. For more methods and classroom/workshop tips, read the guide on how to split a group into random teams.",
  },
];

export default function TeamShufflerPage() {
  const { ensureAccess } = useToolAccess();
  const [raw, setRaw] = useState("");
  const [groupCount, setGroupCount] = useState(3);
  const [unlocked, setUnlocked] = useState(false);
  const [groups, setGroups] = useState<string[][]>([]);

  const names = useMemo(
    () =>
      raw
        .split(/\r?\n|,/)
        .map((s) => s.trim())
        .filter(Boolean),
    [raw],
  );

  const run = () => {
    if (!ensureAccess()) return;
    if (names.length < 2) return;
    const g = Math.min(Math.max(1, groupCount), names.length);
    const shuffled = shuffle(names);
    setGroups(chunkIntoGroups(shuffled, g));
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

      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30">
            <UserGroupIcon className="size-7" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Team Shuffler – Free Random Team Generator
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Free team shuffler: randomize a name list and split into fair breakout groups.
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Use this free <strong>team shuffler</strong> and <strong>random team generator</strong> to{" "}
          <strong>split a group into teams</strong> for class, sports, workshops, or meetings. Paste
          names, choose the number of groups, and shuffle. For methods, odd-number tips, and fairness
          habits, read{" "}
          <Link
            href="/blog/how-to-split-a-group-into-random-teams"
            className="text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:text-emerald-700"
          >
            how to split a group into random teams
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="team-shuffler"
          linkClassName="text-emerald-600 dark:text-emerald-400 underline underline-offset-2 hover:text-emerald-700"
        />

        <div className="space-y-4 rounded-xl border border-input bg-card p-6">
          <div className="space-y-2">
            <Label htmlFor="n">Number of groups</Label>
            <input
              id="n"
              type="number"
              min={1}
              max={50}
              value={groupCount}
              onChange={(e) => setGroupCount(Number(e.target.value) || 1)}
              className="h-10 w-full max-w-xs rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="names">Names (one per line or comma-separated)</Label>
            <textarea
              id="names"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              placeholder={"Alex\nJordan\nSam\n…"}
              className="min-h-[200px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
          </div>
          <Button type="button" onClick={run}>
            Shuffle into groups
          </Button>
        </div>

        {unlocked && groups.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {groups.map((g, i) => (
              <div key={i} className="rounded-xl border border-input bg-muted/30 p-4">
                <p className="text-sm font-semibold text-foreground">Group {i + 1}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground">
                  {g.map((n, idx) => (
                    <li key={`${i}-${idx}-${n}`}>{n}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="prose prose-slate dark:prose-invert max-w-none pt-4">
          <h2 className="text-2xl font-bold mb-3">How this random group maker works</h2>
          <p className="text-slate-600 dark:text-slate-300">
            The tool shuffles your list, then assigns people to teams in order (1, 2, 3… then back to
            1). That round-robin fill keeps group sizes as even as possible without ranking by skill.
            Processing stays in your browser—names are not uploaded for storage.
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-slate-600 dark:text-slate-300">
            <li>Paste names, one per line or separated by commas.</li>
            <li>Set the number of teams or breakout groups.</li>
            <li>Click <strong>Shuffle into groups</strong> and copy the result for your session.</li>
            <li>Shuffle again anytime you want a fresh random split.</li>
          </ol>
        </div>

        <div className="space-y-4 pt-4">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/40"
              >
                <summary className="cursor-pointer font-semibold text-slate-900 dark:text-white">
                  {item.q}
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 dark:border-slate-700">
          <h2 className="mb-4 text-xl font-bold">Related Tools &amp; Guides</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href="/secret-santa-generator"
              className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-500"
            >
              <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">
                Secret Santa Generator
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Random gift assignments with optional exclusions
              </p>
            </Link>
            <Link
              href="/meeting-agenda-builder"
              className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-500"
            >
              <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">
                Meeting Agenda Builder
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Structure breakouts and workshop sessions
              </p>
            </Link>
            <Link
              href="/poll-option-balancer"
              className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-500"
            >
              <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">
                Poll Option Balancer
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Balance choices when a group needs to vote
              </p>
            </Link>
            <Link
              href="/blog/how-to-split-a-group-into-random-teams"
              className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-500 sm:col-span-2"
            >
              <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">
                Guide: How to Split a Group into Random Teams
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Fair methods, odd numbers, classrooms, sports, and workshops
              </p>
            </Link>
            <Link
              href="/blog/productivity-tools-guide"
              className="rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-500 sm:col-span-2"
            >
              <h3 className="mb-1 font-semibold text-slate-900 dark:text-white">
                Guide: Free Online Productivity Tools
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Browse calculators, generators, and other free utilities on eProd
              </p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
