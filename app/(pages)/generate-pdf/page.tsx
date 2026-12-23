"use client";

import { useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  CodeBracketSquareIcon,
  ArrowDownTrayIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "What is a free online PDF generator?",
    a: "A free online PDF generator creates a PDF from a description or LaTeX source. This tool lets you generate LaTeX from a prompt, edit it, then compile and download a PDF—no desktop TeX install required for the compile step on this page.",
  },
  {
    q: "Is create PDF online free?",
    a: "Yes. Generate and compile PDFs on this page with no signup or subscription.",
  },
  {
    q: "Can I edit the LaTeX before downloading?",
    a: "Yes. After generation, edit the LaTeX in the editor, then click Get PDF to compile the current code.",
  },
  {
    q: "What if I already have a PDF to shrink or convert?",
    a: "Use Compress PDF to reduce size, PDF to Word for editable docs, or PDF to Image for page images. See the compress and PDF-to-image guides for step-by-step help.",
  },
  {
    q: "Do I need to install LaTeX locally?",
    a: "No. Use this browser workflow to generate LaTeX and compile to PDF without installing a local TeX distribution for this tool’s compile step.",
  },
];

export default function GeneratePDFPage() {
  const [prompt, setPrompt] = useState(
    "Generate me a LaTeX report for solving 2nd degree equations.",
  );
  const [latex, setLatex] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateLatex = async () => {

    const trimmed = prompt.trim();
    if (!trimmed) {
      setError("Please enter a prompt.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setLatex("");

    try {
      const res = await fetch("/api/generate-latex", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to generate LaTeX");
        return;
      }

      if (data.latex) {
        setLatex(data.latex);
      } else {
        setError("No LaTeX was generated.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGetPdf = async () => {
    if (!latex.trim()) {
      setError("Generate LaTeX first, or paste LaTeX code.");
      return;
    }

    setIsCompiling(true);
    setError(null);

    try {
      const res = await fetch("/api/latex-to-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latex }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError((data as { error?: string }).error || "Failed to compile PDF");
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "document.pdf";
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      setError("Something went wrong while compiling. Please try again.");
    } finally {
      setIsCompiling(false);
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

      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Free Online PDF Generator – Create PDFs
          </h1>
          <p className="mt-1 text-muted-foreground">
            Describe what you want, get LaTeX code, then compile to PDF—no signup.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Related tools:{" "}
            <Link
              href="/compress-pdf"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              Compress PDF
            </Link>
            ,{" "}
            <Link
              href="/pdf-to-word"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              PDF to Word
            </Link>
            ,{" "}
            <Link
              href="/merge-pdf"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              Merge PDF
            </Link>
            ,{" "}
            <Link
              href="/pdf-to-image"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              PDF to Image
            </Link>
            . Guides:{" "}
            <Link
              href="/blog/how-to-compress-a-pdf-online"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              how to compress a PDF online
            </Link>
            ,{" "}
            <Link
              href="/blog/how-to-convert-pdf-to-image"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              how to convert PDF to image
            </Link>
            .
          </p>
        </div>

        <ToolGuideLinks toolPath="generate-pdf" />

        <div className="space-y-2">
          <label
            htmlFor="prompt"
            className="text-sm font-medium text-foreground"
          >
            Prompt
          </label>
          <textarea
            id="prompt"
            className="w-full min-h-[120px] rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            placeholder="e.g. A short article about solving quadratic equations with the discriminant formula and one example"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
          />
          <Button
            onClick={handleGenerateLatex}
            disabled={isGenerating}
            className="gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating LaTeX…
              </>
            ) : (
              <>
                <SparklesIcon className="h-4 w-4" />
                Generate LaTeX
              </>
            )}
          </Button>
        </div>

        {latex && (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <CodeBracketSquareIcon className="h-4 w-4" />
                LaTeX code
              </label>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGetPdf}
                disabled={isCompiling}
                className="gap-1.5"
              >
                {isCompiling ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Compiling…
                  </>
                ) : (
                  <>
                    <ArrowDownTrayIcon className="h-4 w-4" />
                    Get PDF
                  </>
                )}
              </Button>
            </div>
            <textarea
              className="w-full max-h-[400px] min-h-[200px] overflow-auto rounded-lg border border-input bg-muted/50 p-4 text-xs text-foreground font-mono resize-y"
              value={latex}
              onChange={(e) => setLatex(e.target.value)}
              spellCheck={false}
              placeholder="LaTeX code will appear here…"
            />
            <p className="text-xs text-muted-foreground">
              Edit the code if needed, then click &quot;Get PDF&quot; to compile.
            </p>
          </div>
        )}

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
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
