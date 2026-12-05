"use client";

import { useRef, useState } from "react";
import ExamplesSection from "./components/ExamplesSection";
import InputSection from "./components/InputSection";
import ResultCard from "./components/ResultCard";
import { resizeImageToJpeg } from "./components/imageResize";
import type { AnalyzeResult, PreparedImage } from "./components/types";

export default function HomePage() {
  const [text, setText] = useState("");
  const [image, setImage] = useState<PreparedImage | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResult | null>(null);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const inFlightRef = useRef(false);
  const resultContainerRef = useRef<HTMLDivElement | null>(null);

  async function handleImageSelect(file: File) {
    setImageError(null);
    try {
      const prepared = await resizeImageToJpeg(file);
      setImage(prepared);
    } catch {
      setImage(null);
      setImageError("Could not load that image. Please try another screenshot.");
    }
  }

  function handleImageRemove() {
    setImage(null);
    setImageError(null);
  }

  function handleClear() {
    if (inFlightRef.current) return;
    setText("");
    setImage(null);
    setImageError(null);
    setResult(null);
    setError(false);
  }

  function handleExampleSelect(exampleText: string) {
    if (inFlightRef.current) return;
    setText(exampleText);
    setError(false);
  }

  async function handleAnalyze() {
    if (inFlightRef.current || isLoading) return;
    const trimmed = text.trim();
    if (!trimmed && !image) return;

    inFlightRef.current = true;
    setIsLoading(true);
    setError(false);

    try {
      const payload: {
        text?: string;
        imageBase64?: string;
        mimeType?: string;
      } = {};

      if (trimmed) {
        payload.text = trimmed;
      }
      if (image) {
        payload.imageBase64 = image.imageBase64;
        payload.mimeType = image.mimeType;
      }

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as AnalyzeResult;
      setResult(data);
      requestAnimationFrame(() => {
        resultContainerRef.current?.focus();
        resultContainerRef.current?.scrollIntoView({ block: "start" });
      });
    } catch {
      setError(true);
      setResult(null);
    } finally {
      inFlightRef.current = false;
      setIsLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[640px] flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <header className="border-b-2 border-[#0B1220] pb-4">
        <h1 className="text-[36px] font-black leading-tight tracking-tight text-[#0B1220]">
          HOLD ON
        </h1>
        <p className="mt-2 text-[20px] font-semibold leading-snug text-[#0B1220]">
          Got a scary message or call? Paste it here. We&apos;ll tell you if
          it&apos;s a scam.
        </p>
      </header>

      {isLoading && (
        <section
          aria-live="polite"
          className="flex items-center gap-4 rounded-2xl border-2 border-[#0B1220] bg-[#F5F7FA] p-5"
        >
          <svg
            className="h-8 w-8 shrink-0 animate-spin text-[#0B4F6C]"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <p className="text-[20px] font-bold text-[#0B1220]">
            Checking... this takes a few seconds
          </p>
        </section>
      )}

      {error && !isLoading && (
        <section
          role="alert"
          className="space-y-4 rounded-2xl border-2 border-[#9B1C1C] bg-[#FDECEC] p-5"
        >
          <p className="text-[20px] font-bold text-[#9B1C1C]">
            Something went wrong. Please try again. If you&apos;re in danger,
            call 1930.
          </p>
          <button
            type="button"
            onClick={handleAnalyze}
            className="min-h-[56px] rounded-xl border-2 border-[#0B1220] bg-[#9B1C1C] px-6 py-3 text-[20px] font-extrabold text-white hover:bg-[#7F1D1D]"
          >
            Retry
          </button>
        </section>
      )}

      {result && !isLoading && (
        <div ref={resultContainerRef} tabIndex={-1} className="outline-none">
          <ResultCard result={result} />
        </div>
      )}

      <InputSection
        text={text}
        onTextChange={setText}
        image={image}
        imageError={imageError}
        onImageSelect={handleImageSelect}
        onImageRemove={handleImageRemove}
        onSubmit={handleAnalyze}
        onClear={handleClear}
        isLoading={isLoading}
      />

      <ExamplesSection onSelect={handleExampleSelect} disabled={isLoading} />

      <footer className="mt-auto border-t-2 border-[#0B1220] pt-4">
        <p className="text-[20px] font-medium text-[#2D3748]">
          HOLD ON gives guidance, not legal advice. Nothing you paste is stored.
        </p>
      </footer>
    </main>
  );
}
