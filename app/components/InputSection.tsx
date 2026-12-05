"use client";

import { useRef } from "react";
import type { PreparedImage } from "./types";

interface InputSectionProps {
  text: string;
  onTextChange: (value: string) => void;
  image: PreparedImage | null;
  imageError: string | null;
  onImageSelect: (file: File) => void;
  onImageRemove: () => void;
  onSubmit: () => void;
  onClear: () => void;
  isLoading: boolean;
}

export default function InputSection({
  text,
  onTextChange,
  image,
  imageError,
  onImageSelect,
  onImageRemove,
  onSubmit,
  onClear,
  isLoading,
}: InputSectionProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canSubmit = !isLoading && (text.trim().length > 0 || image !== null);

  return (
    <section aria-label="Check a message or screenshot" className="space-y-4">
      <div>
        <label
          htmlFor="scam-message-input"
          className="mb-2 block text-[20px] font-bold text-[#0B1220]"
        >
          Message or call details
        </label>
        <textarea
          id="scam-message-input"
          rows={5}
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Paste the message here, or type what the caller is saying"
          className="w-full rounded-xl border-2 border-[#0B1220] bg-white p-4 text-[20px] leading-relaxed text-[#0B1220] placeholder:text-[#475569]"
        />
      </div>

      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onImageSelect(file);
            }
            e.target.value = "";
          }}
        />

        {!image ? (
          <button
            type="button"
            disabled={isLoading}
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[56px] w-full rounded-xl border-2 border-[#0B1220] bg-[#F5F7FA] px-5 py-3 text-[20px] font-bold text-[#0B1220] hover:bg-[#E2E8F0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Upload a screenshot
          </button>
        ) : (
          <div className="flex items-center justify-between gap-4 rounded-xl border-2 border-[#0B1220] bg-[#F5F7FA] p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.previewUrl}
              alt="Uploaded screenshot preview"
              className="h-20 w-20 rounded-lg border border-[#0B1220] object-cover"
            />
            <button
              type="button"
              disabled={isLoading}
              onClick={onImageRemove}
              className="min-h-[56px] rounded-xl border-2 border-[#0B1220] bg-white px-5 py-3 text-[20px] font-bold text-[#0B1220] hover:bg-[#E2E8F0] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Remove
            </button>
          </div>
        )}

        {imageError && (
          <p role="alert" className="mt-2 text-[20px] font-semibold text-[#9B1C1C]">
            {imageError}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled={!canSubmit}
          onClick={onSubmit}
          className="min-h-[56px] flex-1 rounded-xl border-2 border-[#0B1220] bg-[#0B4F6C] px-6 py-4 text-[22px] font-extrabold text-white hover:bg-[#083B52] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#334155]"
        >
          Check if this is a scam
        </button>

        <button
          type="button"
          disabled={isLoading}
          onClick={onClear}
          className="min-h-[56px] rounded-xl border-2 border-[#0B1220] bg-white px-6 py-4 text-[20px] font-bold text-[#0B1220] hover:bg-[#F5F7FA] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Clear
        </button>
      </div>
    </section>
  );
}
