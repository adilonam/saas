"use client";

import { useState, useRef } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  PhotoIcon,
  DocumentTextIcon,
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "What is a free PDF to Word converter?",
    a: "A free PDF to Word converter turns a PDF into an editable Word document (.docx). This tool lets you convert PDF to Word online in your browser without installing desktop software.",
  },
  {
    q: "Is PDF to Word online free?",
    a: "Yes. Convert a PDF to Word on this page with no signup or subscription.",
  },
  {
    q: "Can I compress or merge a PDF before converting?",
    a: "Yes. Use Compress PDF to reduce file size, Merge PDF to combine files, PDF to Image for page images, or Sign PDF before conversion. Guides cover compressing a PDF and converting PDF to image.",
  },
  {
    q: "Do I need to install software to convert PDF to Word?",
    a: "No. Use this browser-based PDF to Word converter for quick conversions without a desktop installer.",
  },
  {
    q: "What file do I get after conversion?",
    a: "You download an editable .docx Word document generated from your PDF.",
  },
];

export default function PDFToWordPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setError(null);
    } else if (file) {
      setError("Please select a valid PDF file.");
      setSelectedFile(null);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files?.[0] || null;

    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setError(null);
    } else if (file) {
      setError("Please drop a valid PDF file.");
      setSelectedFile(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleConvert = async () => {
    if (!selectedFile) {
      setError("Please select a PDF file to convert.");
      return;
    }

    setIsConverting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await fetch("/api/pdf-to-docx", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        try {
          const errorData = await response.json();
          setError(
            errorData.error ||
              errorData.detail ||
              "Failed to convert PDF to Word.",
          );
        } catch {
          setError("Failed to convert PDF to Word.");
        }
        setIsConverting(false);
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download =
        (selectedFile.name.replace(/\.pdf$/i, "") || "document") + ".docx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error converting PDF to Word:", err);
      setError("An error occurred while converting. Please try again.");
    } finally {
      setIsConverting(false);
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

      <div className="mb-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="size-10 rounded-xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center text-rose-600">
            <PhotoIcon className="size-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            PDF to Word Converter – Free Online Tool
          </h1>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Upload a PDF file and convert it to an editable Word document (.docx)—no signup.
        </p>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Related PDF tools:{" "}
          <Link
            href="/compress-pdf"
            className="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
          >
            Compress PDF
          </Link>
          ,{" "}
          <Link
            href="/merge-pdf"
            className="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
          >
            Merge PDF
          </Link>
          ,{" "}
          <Link
            href="/pdf-to-image"
            className="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
          >
            PDF to Image
          </Link>
          ,{" "}
          <Link
            href="/sign-pdf"
            className="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
          >
            Sign PDF
          </Link>
          . Guides:{" "}
          <Link
            href="/blog/how-to-compress-a-pdf-online"
            className="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
          >
            how to compress a PDF online
          </Link>
          ,{" "}
          <Link
            href="/blog/how-to-convert-pdf-to-image"
            className="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
          >
            how to convert PDF to image
          </Link>
          .
        </p>
      </div>

      <ToolGuideLinks
        toolPath="pdf-to-word"
        linkClassName="text-rose-700 dark:text-rose-400 underline underline-offset-2 hover:text-rose-800"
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
          Drag and drop a PDF file here, or
        </p>
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          disabled={isConverting}
          className="rounded-xl"
        >
          Select PDF File
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFileSelect}
          className="hidden"
          disabled={isConverting}
        />
      </div>

      {selectedFile && (
        <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <DocumentTextIcon className="size-6 text-red-600 dark:text-red-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                {selectedFile.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSelectedFile(null)}
            disabled={isConverting}
            className="rounded-xl shrink-0"
          >
            Clear
          </Button>
        </div>
      )}

      <div className="flex gap-4 mb-10">
        <Button
          onClick={handleConvert}
          disabled={!selectedFile || isConverting}
          className="gap-2"
        >
          {isConverting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Converting…
            </>
          ) : (
            <>
              <ArrowDownTrayIcon className="h-4 w-4" />
              Convert to Word
            </>
          )}
        </Button>
        {selectedFile && (
          <Button
            variant="outline"
            onClick={() => setSelectedFile(null)}
            disabled={isConverting}
            className="rounded-xl"
          >
            Remove File
          </Button>
        )}
      </div>

      <div className="p-6 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-2xl">
        <h3 className="text-sm font-semibold text-rose-900 dark:text-rose-300 mb-2">
          How to convert PDF to Word:
        </h3>
        <ol className="text-sm text-rose-800 dark:text-rose-400 list-decimal list-inside space-y-1">
          <li>Select or drag and drop a PDF file.</li>
          <li>Review the selected file details.</li>
          <li>Click &quot;Convert to Word&quot; to start the conversion.</li>
          <li>Your .docx file will be downloaded automatically.</li>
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
