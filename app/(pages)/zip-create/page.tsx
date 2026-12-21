"use client";

import { useState, useRef } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import {
  ArrowUpTrayIcon,
  ArrowDownTrayIcon,
  DocumentTextIcon,
  XMarkIcon,
  CubeIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

interface SelectedFile {
  file: File;
  id: string;
}

const FAQ_ITEMS = [
  {
    q: "What is a free online ZIP creator?",
    a: "A free online ZIP creator packages one or more files into a single .zip archive you can download. This tool lets you create a ZIP file online without installing desktop software or signing up.",
  },
  {
    q: "Is creating a ZIP file online free?",
    a: "Yes. Create a ZIP archive on this page with no signup or subscription.",
  },
  {
    q: "Can I zip PDFs, images, and mixed file types?",
    a: "Yes. Select any combination of files your browser can upload, then download one archive. For PDF workflows, you may want to convert PDF pages to images or merge PDFs before packaging.",
  },
  {
    q: "Do I need to install software to create a ZIP?",
    a: "No. Use this browser-based ZIP creator instead of installing a desktop archive utility for quick one-off packs.",
  },
  {
    q: "How else can I share files without signing up?",
    a: "See the guide on how to send files between devices without signing up, or use related PDF tools when your archive starts as documents.",
  },
];

export default function ZipCreatePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<SelectedFile[]>([]);
  const [isZipping, setIsZipping] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newFiles: SelectedFile[] = files.map((file) => ({
      file,
      id: `${Date.now()}-${Math.random()}`,
    }));

    setSelectedFiles((prev) => [...prev, ...newFiles]);
    setError(null);

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeFile = (id: string) => {
    setSelectedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const files = Array.from(e.dataTransfer.files || []);
    if (files.length === 0) return;

    const newFiles: SelectedFile[] = files.map((file) => ({
      file,
      id: `${Date.now()}-${Math.random()}`,
    }));

    setSelectedFiles((prev) => [...prev, ...newFiles]);
    setError(null);
  };

  const handleZip = async () => {
    if (selectedFiles.length === 0) {
      setError("Please select at least one file.");
      return;
    }

    setIsZipping(true);
    setError(null);

    try {
      const formData = new FormData();
      selectedFiles.forEach(({ file }) => {
        formData.append("files", file);
      });

      const response = await fetch("/api/zip-create", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        setError(
          (errorData as { error?: string }).error || "Failed to create ZIP"
        );
        return;
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "archive.zip";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setSelectedFiles([]);
    } catch {
      setError("Something went wrong while creating the ZIP. Please try again.");
    } finally {
      setIsZipping(false);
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
          <div className="size-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600">
            <CubeIcon className="size-5" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Free Online ZIP Creator – Create ZIP File Online
          </h1>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Select one or more files and package them into a single ZIP archive—no signup.
        </p>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Use this free <strong>online ZIP creator</strong> to{" "}
          <strong>create a ZIP file online</strong>. Working with PDFs first? See{" "}
          <Link
            href="/blog/how-to-convert-pdf-to-image"
            className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800"
          >
            how to convert PDF to image
          </Link>
          ,{" "}
          <Link
            href="/blog/merge-pdf-files-guide"
            className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800"
          >
            how to merge PDF files
          </Link>
          , or{" "}
          <Link
            href="/blog/how-to-send-files-without-signing-up"
            className="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800"
          >
            how to send files without signing up
          </Link>
          .
        </p>
      </div>

      <ToolGuideLinks
        toolPath="zip-create"
        linkClassName="text-amber-700 dark:text-amber-400 underline underline-offset-2 hover:text-amber-800"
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
          Drag and drop files here, or
        </p>
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          disabled={isZipping}
          className="rounded-xl"
        >
          Select Files
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileSelect}
          className="hidden"
          disabled={isZipping}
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
                  disabled={isZipping}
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
          onClick={handleZip}
          disabled={selectedFiles.length === 0 || isZipping}
          className="gap-2"
        >
          {isZipping ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating…
            </>
          ) : (
            <>
              <ArrowDownTrayIcon className="h-4 w-4" />
              Create ZIP
            </>
          )}
        </Button>
        {selectedFiles.length > 0 && (
          <Button
            variant="outline"
            onClick={() => setSelectedFiles([])}
            disabled={isZipping}
            className="rounded-xl"
          >
            Clear All
          </Button>
        )}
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
