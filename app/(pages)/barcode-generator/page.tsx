"use client";

import { useState, useCallback, useRef } from "react";
import DashboardLayout from "components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bars3BottomLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FORMATS = [
  { value: "CODE128", label: "CODE128 (alphanumeric)" },
  { value: "CODE39", label: "CODE39" },
  { value: "EAN13", label: "EAN-13 (12 or 13 digits)" },
  { value: "EAN8", label: "EAN-8 (7 or 8 digits)" },
  { value: "UPC", label: "UPC (11 or 12 digits)" },
  { value: "ITF", label: "ITF (Interleaved 2 of 5)" },
] as const;

type Format = (typeof FORMATS)[number]["value"];

const FAQ_ITEMS = [
  {
    q: "What is a free barcode generator online?",
    a: "A free barcode generator online creates a scannable barcode image from text or digits. This tool supports CODE128, CODE39, EAN-13, EAN-8, UPC, and ITF—no signup required.",
  },
  {
    q: "Can I create a barcode PNG or SVG?",
    a: "This page draws the barcode on a canvas you can save as a PNG (right-click the image or use your browser’s save tools). For SVG workflows, export PNG first or use a design tool that re-traces or embeds the PNG.",
  },
  {
    q: "Which barcode format should I choose?",
    a: "CODE128 works for most alphanumeric labels. Use EAN-13 or UPC for retail product codes when you already have valid digits. Match the format your scanner or marketplace expects.",
  },
  {
    q: "Is the barcode generator free?",
    a: "Yes. Generate barcodes in your browser with no signup or subscription.",
  },
  {
    q: "Where else can I find free productivity tools?",
    a: "Browse the free online productivity tools guide for calculators, PDF tools, and generators—or use QR generate when you need a QR code instead of a linear barcode.",
  },
];

function validateValue(format: Format, value: string): string | null {
  const digits = value.replace(/\s/g, "");
  switch (format) {
    case "EAN13":
      if (!/^\d{12,13}$/.test(digits)) return "EAN-13 needs 12 or 13 digits.";
      return null;
    case "EAN8":
      if (!/^\d{7,8}$/.test(digits)) return "EAN-8 needs 7 or 8 digits.";
      return null;
    case "UPC":
      if (!/^\d{11,12}$/.test(digits)) return "UPC needs 11 or 12 digits.";
      return null;
    default:
      if (!value.trim()) return "Enter a value to encode.";
      return null;
  }
}

export default function BarcodeGeneratorPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [value, setValue] = useState("");
  const [format, setFormat] = useState<Format>("CODE128");
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    const v = format === "CODE128" || format === "CODE39" ? value.trim() : value.replace(/\s/g, "");
    const validationError = validateValue(format, v);
    if (validationError) {
      setError(validationError);
      setGenerated(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    setError(null);
    try {
      const JsBarcode = (await import("jsbarcode")).default;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      JsBarcode(canvas, v, {
        format,
        width: 2,
        height: 80,
        displayValue: true,
        margin: 10,
      });
      setGenerated(true);
    } catch (e) {
      console.error(e);
      setError("Could not generate barcode. Check the value and format.");
      setGenerated(false);
    }
  }, [value, format]);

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

      <div className="mx-auto max-w-lg space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Free Barcode Generator Online – Create Barcode PNG
          </h1>
          <p className="mt-1 text-muted-foreground">
            Create CODE128, EAN, UPC, and more barcode images in your browser. No signup.
          </p>
        </div>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Use this <strong>free barcode generator online</strong> to{" "}
          <strong>create barcode PNG</strong> images for labels or testing. Need a QR code instead? Try{" "}
          <Link
            href="/qr-generate"
            className="text-slate-900 underline underline-offset-2 hover:text-slate-700 dark:text-slate-100"
          >
            QR generate
          </Link>
          . More free utilities:{" "}
          <Link
            href="/blog/productivity-tools-guide"
            className="text-slate-900 underline underline-offset-2 hover:text-slate-700 dark:text-slate-100"
          >
            free online productivity tools guide
          </Link>
          .
        </p>

        <ToolGuideLinks
          toolPath="barcode-generator"
          linkClassName="text-slate-900 dark:text-slate-100 underline underline-offset-2 hover:text-slate-700"
        />

        <div className="space-y-4 rounded-xl border border-input bg-card p-6">
          <div className="space-y-2">
            <Label htmlFor="fmt">Format</Label>
            <select
              id="fmt"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={format}
              onChange={(e) => setFormat(e.target.value as Format)}
            >
              {FORMATS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="val">Value</Label>
            <Input
              id="val"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={
                format.startsWith("EAN") || format === "UPC" ? "5901234123457" : "HELLO-123"
              }
            />
          </div>

          <Button type="button" onClick={handleSubmit} className="gap-2">
            <Bars3BottomLeftIcon className="h-4 w-4" />
            Generate barcode
          </Button>
        </div>

        <div className="rounded-xl border border-input bg-muted/30 p-6 flex flex-col items-center min-h-[140px] justify-center">
          <canvas ref={canvasRef} className="max-w-full h-auto bg-white rounded-md" />
          {generated && (
            <p className="mt-3 text-xs text-muted-foreground text-center">
              Right-click the image to save, or use your browser&apos;s screenshot tool.
            </p>
          )}
        </div>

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
