"use client";

import { useEffect, useState } from "react";
import type { AnalyzeResult, Verdict } from "./types";

interface ResultCardProps {
  result: AnalyzeResult;
}

const VERDICT_CONFIG: Record<
  Verdict,
  {
    title: string;
    bannerClasses: string;
    borderClasses: string;
  }
> = {
  RED: {
    title: "STOP. THIS IS A SCAM.",
    bannerClasses: "bg-[#9B1C1C] text-white",
    borderClasses: "border-[#9B1C1C]",
  },
  AMBER: {
    title: "BE CAREFUL. CHECK FIRST.",
    bannerClasses: "bg-[#F59E0B] text-black",
    borderClasses: "border-[#0B1220]",
  },
  GREEN: {
    title: "LOOKS SAFE.",
    bannerClasses: "bg-[#11612B] text-white",
    borderClasses: "border-[#11612B]",
  },
};

export default function ResultCard({ result }: ResultCardProps) {
  const [openTacticIndices, setOpenTacticIndices] = useState<number[]>([]);
  const [reasonsOpen, setReasonsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOpenTacticIndices([]);
    setReasonsOpen(false);
    setCopied(false);
  }, [result]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const config = VERDICT_CONFIG[result.verdict];
  const confidencePercent = Math.round(
    Math.min(1, Math.max(0, result.confidence)) * 100
  );

  function toggleTactic(index: number) {
    setOpenTacticIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result.say_this);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const whatsappUrl =
    "https://wa.me/?text=" +
    encodeURIComponent(
      `Please help. I got a message or call that looks like a scam (${result.headline}). I have not sent any money or OTP. Please call me now.`
    );

  return (
    <section
      aria-live="polite"
      className={`overflow-hidden rounded-2xl border-2 bg-white ${config.borderClasses}`}
    >
      {/* Full-width verdict banner */}
      <div className={`w-full p-5 sm:p-6 ${config.bannerClasses}`}>
        <p className="text-[32px] font-black leading-tight tracking-tight sm:text-[36px]">
          {config.title}
        </p>
        <h2 className="mt-3 text-[28px] font-extrabold leading-snug sm:text-[32px]">
          {result.headline}
        </h2>
        <p className="mt-2 text-[20px] font-bold">
          Confidence: {confidencePercent}%
        </p>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        {/* Helpline for RED */}
        {result.verdict === "RED" && (
          <div className="rounded-xl border-2 border-[#9B1C1C] bg-[#FDECEC] p-4">
            <a
              href="tel:1930"
              className="block text-[20px] font-extrabold text-[#9B1C1C] underline"
            >
              Helpline: call 1930 (India&apos;s cybercrime helpline)
            </a>
          </div>
        )}

        {/* How they are pressuring you (tactics) */}
        {result.tactics.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-[22px] font-extrabold text-[#0B1220]">
              How they are pressuring you
            </h3>
            <div className="space-y-3">
              {result.tactics.map((tactic, idx) => {
                const isOpen = openTacticIndices.includes(idx);
                return (
                  <div key={`${tactic.name}-${idx}`} className="space-y-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleTactic(idx)}
                      className="min-h-[56px] w-full rounded-xl border-2 border-[#0B1220] bg-[#FEF6E6] px-4 py-3 text-left text-[20px] font-bold text-[#0B1220] hover:bg-[#FDE68A]"
                    >
                      {tactic.name} {isOpen ? "▲" : "▼"}
                    </button>
                    {isOpen && (
                      <p className="rounded-xl border border-[#0B1220] bg-[#F5F7FA] p-4 text-[20px] leading-relaxed text-[#0B1220]">
                        {tactic.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Do this now */}
        <div className="space-y-3">
          <h3 className="text-[22px] font-extrabold text-[#0B1220]">
            Do this now
          </h3>
          <ol className="list-decimal space-y-2 pl-7 text-[22px] font-bold leading-snug text-[#0B1220]">
            {result.do_now.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>

        {/* Say this to the caller */}
        <div className="space-y-3 rounded-xl border-2 border-[#0B1220] bg-[#F5F7FA] p-4">
          <h3 className="text-[22px] font-extrabold text-[#0B1220]">
            Say this to the caller
          </h3>
          <p className="text-[20px] font-semibold leading-relaxed text-[#0B1220]">
            &ldquo;{result.say_this}&rdquo;
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[56px] rounded-xl border-2 border-[#0B1220] bg-white px-6 py-3 text-[20px] font-bold text-[#0B1220] hover:bg-[#E2E8F0]"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Why we think so (collapsed by default) */}
        {result.reasons.length > 0 && (
          <div className="space-y-3">
            <button
              type="button"
              aria-expanded={reasonsOpen}
              onClick={() => setReasonsOpen((prev) => !prev)}
              className="min-h-[56px] w-full rounded-xl border-2 border-[#0B1220] bg-white px-4 py-3 text-left text-[20px] font-bold text-[#0B1220] hover:bg-[#F5F7FA]"
            >
              Why we think so {reasonsOpen ? "▲" : "▼"}
            </button>
            {reasonsOpen && (
              <ul className="list-disc space-y-2 rounded-xl border border-[#0B1220] bg-[#F5F7FA] py-4 pl-8 pr-4 text-[20px] leading-relaxed text-[#0B1220]">
                {result.reasons.map((reason, idx) => (
                  <li key={idx}>{reason}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Alert my family on WhatsApp (RED and AMBER only) */}
        {(result.verdict === "RED" || result.verdict === "AMBER") && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] w-full items-center justify-center rounded-xl border-2 border-[#0B1220] bg-[#11612B] px-6 py-4 text-center text-[22px] font-extrabold text-white hover:bg-[#0C4A20]"
          >
            Alert my family on WhatsApp
          </a>
        )}
      </div>
    </section>
  );
}
