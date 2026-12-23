"use client";

import { useState, useRef } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  DocumentMagnifyingGlassIcon,
  DocumentTextIcon,
  XMarkIcon,
  ArrowUpTrayIcon,
} from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

interface SelectedFile {
  file: File;
  id: string;
}

interface SummaryResult {
  filename: string;
  total_pages: number;
  summary: string;
}

const FAQ_ITEMS = [
  {
    q: "What is an AI PDF summarizer?",
    a: "An AI PDF summarizer extracts text from a PDF and produces a shorter overview of the main points. This free tool lets you summarize a PDF online in your browser.",
  },
  {
    q: "Is summarize PDF free online?",
    a: "Yes. Summarize PDFs on this page with no signup or subscription.",
  },
  {
    q: "Can I summarize more than one PDF?",
    a: "Yes. Select one or more PDF files, then run summarize to get a summary card for each file.",
  },
  {
    q: "What if my PDF is too large to upload?",
    a: "Try Compress PDF first to reduce file size, or convert pages with PDF to Image when you only need a visual overview. See the guide on how to compress a PDF online.",
  },
  {
    q: "Do I need desktop software to summarize a PDF?",
    a: "No. Use this browser-based AI PDF summarizer instead of installing a desktop app for quick summaries.",
  },
];

export default function SummarizePDFPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SummaryResult[]>([]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    if (pdfFiles.length !== files.length) {
      setError("Some files are not PDFs. Only PDF files are allowed.");
      setTimeout(() => setError(null), 5000);
    }

    const newFiles: SelectedFile[] = pdfFiles.map((file) => ({
      file,
      id: `${Date.now()}-${Math.random()}`,
    }));

    setSelectedFiles((prev) => [...prev, ...newFiles]);
    setError(null);
    setResults([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const removeFile = (id: string) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== id));
    setResults([]);
  };

  const handleSummarize = async () => {
    if (selectedFiles.length === 0) {
      setError("Please select at least one PDF file");
      return;
    }

    setIsSummarizing(true);
    setError(null);
    setResults([]);

    try {
      const formData = new FormData();
      selectedFiles.forEach(({ file }) => {
        formData.append("files", file);
      });

      const response = await fetch("/api/summarize-pdf", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        try {
          const errorData = await response.json();
          setError(errorData.error || "Failed to summarize PDFs");
        } catch {
          setError("Failed to summarize PDFs");
        }
        setIsSummarizing(false);
        return;
      }

const data = (await response.json()) as { summaries: SummaryResult[] };
      setResults(data.summaries || []);
    } catch (err) {
      console.error("Error summarizing PDFs:", err);
      setError("An error occurred while summarizing. Please try again.");
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = Array.from(e.dataTransfer.files);
    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    if (pdfFiles.length !== files.length) {
      setError("Some files are not PDFs. Only PDF files are allowed.");
      setTimeout(() => setError(null), 5000);
    }

    const newFiles: SelectedFile[] = pdfFiles.map((file) => ({
      file,
      id: `${Date.now()}-${Math.random()}`,
    }));

    setSelectedFiles((prev) => [...prev, ...newFiles]);
    setError(null);
    setResults([]);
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

      <div className="mb-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="size-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600">
            <DocumentMagnifyingGlassIcon className="size-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Summarize PDF Free Online – AI PDF Summarizer
          </h1>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Upload PDF files to extract text and get an AI-generated summary for each—no signup.
        </p>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Related tools:{" "}
          <Link
            href="/compress-pdf"
            className="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
          >
            Compress PDF
          </Link>
          ,{" "}
          <Link
            href="/pdf-to-word"
            className="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
          >
            PDF to Word
          </Link>
          ,{" "}
          <Link
            href="/pdf-to-image"
            className="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
          >
            PDF to Image
          </Link>
          ,{" "}
          <Link
            href="/merge-pdf"
            className="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
          >
            Merge PDF
          </Link>
          . Guides:{" "}
          <Link
            href="/blog/how-to-compress-a-pdf-online"
            className="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
          >
            how to compress a PDF online
          </Link>
          ,{" "}
          <Link
            href="/blog/how-to-convert-pdf-to-image"
            className="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
          >
            how to convert PDF to image
          </Link>
          .
        </p>
      </div>

      <ToolGuideLinks
        toolPath="summarize-pdf"
        linkClassName="text-indigo-700 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-800"
      />

      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      <div
        className="mb-8 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center hover:border-slate-400 dark:hover:border-slate-600 transition-colors bg-slate-50/50 dark:bg-slate-900/40"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <ArrowUpTrayIcon className="size-12 mx-auto mb-4 text-slate-400 dark:text-slate-500" />
        <p className="text-slate-600 dark:text-slate-400 mb-2">
          Drag and drop PDF files here, or
        </p>
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          disabled={isSummarizing}
          className="rounded-xl"
        >
          Select PDF Files
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          disabled={isSummarizing}
        />
      </div>

      {selectedFiles.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Selected Files ({selectedFiles.length})
          </h2>
          <div className="space-y-2">
            {selectedFiles.map(({ file, id }) => (
              <div
                key={id}
                className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <DocumentTextIcon className="size-5 text-red-600 dark:text-red-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(id)}
                  disabled={isSummarizing}
                  className="shrink-0 rounded-xl"
                >
                  <XMarkIcon className="size-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4 mb-10">
        <Button
          onClick={handleSummarize}
          disabled={selectedFiles.length === 0 || isSummarizing}
          className="gap-2"
        >
          {isSummarizing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Summarizing…
            </>
          ) : (
            <>
              <DocumentMagnifyingGlassIcon className="h-4 w-4" />
              Summarize PDFs
            </>
          )}
        </Button>
        {selectedFiles.length > 0 && (
          <Button
            variant="outline"
            onClick={() => {
              setSelectedFiles([]);
              setResults([]);
            }}
            disabled={isSummarizing}
            className="rounded-xl"
          >
            Clear All
          </Button>
        )}
      </div>

      {results.length > 0 && (
        <div className="space-y-6 mb-12">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Summaries
          </h2>
          {results.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <DocumentTextIcon className="size-5 text-red-600 dark:text-red-400 shrink-0" />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate">
                  {item.filename}
                </h3>
                {item.total_pages > 0 && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.total_pages} page{item.total_pages !== 1 ? "s" : ""}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-2xl">
        <h3 className="text-sm font-semibold text-indigo-900 dark:text-indigo-300 mb-2">
          How it works
        </h3>
        <ol className="text-sm text-indigo-800 dark:text-indigo-400 list-decimal list-inside space-y-1">
          <li>Select or drag and drop one or more PDF files</li>
          <li>Click &quot;Summarize PDFs&quot; to start</li>
          <li>Text is extracted via our backend, then summarized with AI</li>
          <li>Each PDF&apos;s summary is shown in a card below</li>
        </ol>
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
    </DashboardLayout>
  );
}
