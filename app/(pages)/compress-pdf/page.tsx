"use client";

import { useEffect, useRef, useState } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  DocumentArrowDownIcon,
  DocumentIcon,
} from "@heroicons/react/24/outline";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

type PdfSetting = "screen" | "ebook" | "printer" | "prepress" | "default";

const FAQ_ITEMS = [
  {
    q: "What is a free PDF compressor?",
    a: "A free PDF compressor reduces PDF file size so the document is easier to email or upload. This tool lets you compress a PDF online with quality presets—no signup.",
  },
  {
    q: "Is compress PDF online free?",
    a: "Yes. Compress PDFs on this page with no signup or subscription.",
  },
  {
    q: "How do you reduce PDF file size without losing quality?",
    a: "Choose a milder preset (for example ebook or printer) when text sharpness matters, and use stronger presets only when a smaller file is the priority. See the guide on how to compress a PDF online for a step-by-step walkthrough.",
  },
  {
    q: "What presets can I use?",
    a: "Ghostscript-style settings include screen, ebook, printer, prepress, and default. Pick the balance of size vs. fidelity that fits your destination.",
  },
  {
    q: "What else can I do with PDFs after compressing?",
    a: "Merge PDFs, convert to Word or images, or sign documents with the related free tools linked on this page.",
  },
];

export default function CompressPDFPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [pdfSettings, setPdfSettings] = useState<PdfSetting>("ebook");

  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);

  const [isCompressing, setIsCompressing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (compressedUrl) URL.revokeObjectURL(compressedUrl);
    };
  }, [compressedUrl]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (!f) return;

    if (f.type !== "application/pdf" || !f.name.toLowerCase().endsWith(".pdf")) {
      setError("Please select a valid PDF file.");
      return;
    }

    if (compressedUrl) URL.revokeObjectURL(compressedUrl);

    setFile(f);
    setCompressedUrl(null);
    setCompressedSize(null);
    setError(null);
  };

  const handleCompress = async () => {
    if (!file) {
      setError("Please select a PDF first.");
      return;
    }

    setIsCompressing(true);
    setError(null);
    setCompressedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setCompressedSize(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      if (pdfSettings) formData.append("pdf_settings", pdfSettings);

      const res = await fetch("/api/compress-pdf", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError((data as { error?: string }).error || "Failed to compress PDF");
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setCompressedUrl(url);
      setCompressedSize(blob.size);
    } catch {
      setError("Something went wrong while compressing. Please try again.");
    } finally {
      setIsCompressing(false);
    }
  };

  const handleDownload = () => {
    if (!compressedUrl) return;
    const a = document.createElement("a");
    a.href = compressedUrl;
    a.download = "compressed.pdf";
    a.click();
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
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600">
            <DocumentArrowDownIcon className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-foreground">
              Compress PDF Online – Reduce PDF File Size
            </h1>
            <p className="mt-1 text-muted-foreground">
              Upload a PDF, apply Ghostscript PDF settings, and download the optimized result—no signup.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Read{" "}
              <Link
                href="/blog/how-to-compress-a-pdf-online"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
              >
                how to compress a PDF online
              </Link>
              . Related tools:{" "}
              <Link
                href="/merge-pdf"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
              >
                Merge PDF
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
                href="/pdf-to-image"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
              >
                PDF to Image
              </Link>
              ,{" "}
              <Link
                href="/sign-pdf"
                className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
              >
                Sign PDF
              </Link>
              .
            </p>
          </div>
        </div>

        <ToolGuideLinks toolPath="compress-pdf" />

        <div className="rounded-xl border border-input bg-card p-6 space-y-4">
          <div className="flex items-center gap-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2"
            >
              <ArrowUpTrayIcon className="h-4 w-4" />
              Choose PDF
            </Button>
            {file ? (
              <span className="text-sm text-muted-foreground truncate max-w-[260px]">
                {file.name}
              </span>
            ) : (
              <span className="text-sm text-muted-foreground">No PDF selected</span>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              PDF Settings (Ghostscript)
            </label>
            <select
              value={pdfSettings}
              onChange={(e) => setPdfSettings(e.target.value as PdfSetting)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              disabled={isCompressing}
            >
              <option value="screen">screen</option>
              <option value="ebook">ebook</option>
              <option value="printer">printer</option>
              <option value="prepress">prepress</option>
              <option value="default">default</option>
            </select>
          </div>

          <Button
            onClick={handleCompress}
            disabled={!file || isCompressing}
            className="gap-2"
          >
            {isCompressing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Compressing…
              </>
            ) : (
              <>
                <DocumentIcon className="h-4 w-4" />
                Compress PDF
              </>
            )}
          </Button>
        </div>

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        {compressedUrl && (
          <div className="rounded-xl border border-input bg-muted/30 p-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">Compressed PDF ready</p>
                {compressedSize != null && (
                  <p className="text-sm text-muted-foreground">
                    Output size: {(compressedSize / 1024 / 1024).toFixed(2)} MB
                  </p>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                className="gap-2"
              >
                <ArrowDownTrayIcon className="h-4 w-4" />
                Download
              </Button>
            </div>

            <iframe
              src={compressedUrl}
              className="w-full h-[520px] rounded-lg border border-input bg-white"
              title="Compressed PDF preview"
            />
          </div>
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

