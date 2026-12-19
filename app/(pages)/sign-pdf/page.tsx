"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "components/DashboardLayout";
import TopBar from "components/sign-pdf/TopBar";
import PDFViewer from "components/sign-pdf/PDFViewer";
import SignatureOptionsPanel from "components/sign-pdf/SignatureOptionsPanel";
import SignatureCanvasModal from "components/sign-pdf/SignatureCanvasModal";
import InitialsCanvasModal from "components/sign-pdf/InitialsCanvasModal";
import { usePDFConversion } from "components/sign-pdf/hooks/usePDFConversion";
import { signPDF } from "components/sign-pdf/utils/pdfSigning";
import { SignaturePosition } from "components/sign-pdf/types";
import Link from "next/link";
import ToolGuideLinks from "components/ToolGuideLinks";

const FAQ_ITEMS = [
  {
    q: "How do I sign a PDF online for free?",
    a: "Upload your PDF, draw or place a signature, position it on the page, then download the signed file. This free Sign PDF tool works in your browser. For a full walkthrough, see how to sign PDF documents online.",
  },
  {
    q: "Is Sign PDF free?",
    a: "Yes. Sign PDF documents in the browser with no signup required for the core signing workflow on eProd.",
  },
  {
    q: "Do I need to install software to sign a PDF?",
    a: "No. Open this page, upload the PDF, add your signature, and download—no desktop installer required.",
  },
  {
    q: "Can I merge PDFs before signing?",
    a: "Yes. Combine pages with the free merge PDF tool first, then return here to sign. Guide: how to merge PDF files.",
  },
  {
    q: "Is a drawn signature the same as a certificate-based digital signature?",
    a: "A drawn or image signature shows intent visually. Certificate-based digital signatures use cryptographic keys and different software. Choose the method your recipient or legal process requires.",
  },
];

export default function SignPDFPage() {
  const [signatureType, setSignatureType] = useState<"simple" | "digital">(
    "simple",
  );
  const [signatureImage, setSignatureImage] = useState<string | null>(null);
  const [signaturePositions, setSignaturePositions] = useState<
    SignaturePosition[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSignatureCanvas, setShowSignatureCanvas] = useState(false);
  const [showInitialsCanvas, setShowInitialsCanvas] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    pdfFile,
    pdfPageImages,
    isLoading: isConverting,
    pdfPages,
    pageImageRefs,
    handleFileChange,
  } = usePDFConversion();

  const [isDraggingNewSignature, setIsDraggingNewSignature] = useState(false);

  // Cleanup image URLs
  useEffect(() => {
    return () => {
      pdfPageImages.forEach((url) => {
        if (url.startsWith("blob:")) {
          URL.revokeObjectURL(url);
        }
      });
      if (signatureImage && signatureImage.startsWith("blob:")) {
        URL.revokeObjectURL(signatureImage);
      }
    };
  }, [pdfPageImages, signatureImage]);

  const handleSignatureSave = (imageData: string) => {
    setSignatureImage(imageData);
  };

  const handleRemoveSignature = (index: number) => {
    setSignaturePositions(signaturePositions.filter((_, i) => i !== index));
  };

  const downloadSignedPDF = async () => {
    // Check authentication — send to signup with callback so they can sign up or sign in and return here

    if (!pdfFile || !signatureImage || signaturePositions.length === 0) {
      alert("Please upload a PDF, create a signature, and place it on the PDF");
      return;
    }

    try {
      setIsLoading(true);

      const signCheckResponse = await fetch("/api/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (!signCheckResponse.ok) {
        const errData = await signCheckResponse.json().catch(() => ({}));
        throw new Error(errData.error || "Subscription check failed");
      }

      // Proceed with PDF signing
      const blob = await signPDF(
        pdfFile,
        signatureImage,
        signaturePositions,
        pdfPages,
        pageImageRefs.current,
      );
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = pdfFile.name.replace(".pdf", "_signed.pdf");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error signing PDF:", error);
      alert("Error signing PDF. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout fullWidth>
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

      <div className="flex flex-col h-full min-h-0">
        <p className="px-4 pt-3 text-sm text-slate-600 dark:text-slate-300 shrink-0">
          Free browser PDF signing. Guides:{" "}
          <Link
            href="/blog/how-to-sign-pdf-documents"
            className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
          >
            how to sign PDF documents online
          </Link>
          {" · "}
          <Link
            href="/blog/merge-pdf-files-guide"
            className="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
          >
            how to merge PDF files
          </Link>
          .
        </p>
        <div className="px-4 shrink-0">
          <ToolGuideLinks
            toolPath="sign-pdf"
            linkClassName="text-indigo-600 dark:text-indigo-400 underline underline-offset-2 hover:text-indigo-700"
          />
        </div>
        <main className="flex flex-col flex-1 overflow-hidden min-h-0">
        <TopBar
          pdfFile={pdfFile}
          currentPage={currentPage}
          pdfPages={pdfPages}
          onPageChange={setCurrentPage}
        />

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <PDFViewer
            pdfFile={pdfFile}
            pdfPageImages={pdfPageImages}
            currentPage={currentPage}
            pdfPages={pdfPages}
            isLoading={isConverting}
            signatureImage={signatureImage}
            signaturePositions={signaturePositions}
            onFileChange={handleFileChange}
            onPageChange={setCurrentPage}
            onPositionUpdate={setSignaturePositions}
            onRemoveSignature={handleRemoveSignature}
          />

          <SignatureOptionsPanel
            signatureType={signatureType}
            onSignatureTypeChange={setSignatureType}
            signatureImage={signatureImage}
            isDragging={isDraggingNewSignature}
            onEditSignature={() => setShowSignatureCanvas(true)}
            onDragStart={(e) => {
              if (!signatureImage) return;
              setIsDraggingNewSignature(true);
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", "");
            }}
            onDragEnd={() => setIsDraggingNewSignature(false)}
            onTouchStart={(e) => {
              if (!signatureImage) return;
              setIsDraggingNewSignature(true);
              e.preventDefault();
            }}
            onTouchMove={(e) => {
              if (isDraggingNewSignature) {
                e.preventDefault();
              }
            }}
            onSign={downloadSignedPDF}
            canSign={
              !!pdfFile &&
              !!signatureImage &&
              signaturePositions.length > 0 &&
              !isLoading
            }
          />
        </div>
        </main>

        <SignatureCanvasModal
          isOpen={showSignatureCanvas}
          onClose={() => setShowSignatureCanvas(false)}
          onSave={handleSignatureSave}
        />

        <InitialsCanvasModal
          isOpen={showInitialsCanvas}
          onClose={() => setShowInitialsCanvas(false)}
          onSave={(imageData) => {
            // Handle initials save if needed
            console.log("Initials saved:", imageData);
          }}
        />

        <div className="px-4 py-8 shrink-0 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950">
          <div className="max-w-3xl mx-auto">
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
      </div>
    </DashboardLayout>
  );
}
