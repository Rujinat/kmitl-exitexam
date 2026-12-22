"use client";

import React, { useEffect, useState } from "react";
import { Volume2, Square, FileText, ChevronDown, ChevronUp } from "lucide-react";
import { speakText, stopSpeaking } from "@/lib/sound";

interface ListeningPlayerProps {
  script: string;
  defaultAccent?: "en-US" | "en-GB";
  canShowTranscript?: boolean;
  /** เปลี่ยนค่าเมื่อเปลี่ยนข้อ เพื่อหยุดเสียงและซ่อนสคริปต์อัตโนมัติ */
  autoResetKey?: string;
}

const SPEEDS = [0.8, 1.0, 1.2] as const;

export default function ListeningPlayer({
  script,
  defaultAccent = "en-US",
  canShowTranscript = false,
  autoResetKey,
}: ListeningPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [accent, setAccent] = useState<"en-US" | "en-GB">(defaultAccent);
  const [rate, setRate] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);

  // รีเซ็ตเสียงเมื่อเปลี่ยนข้อ
  useEffect(() => {
    stopSpeaking();
    setIsPlaying(false);
    setShowTranscript(false);
    setAccent(defaultAccent);
  }, [autoResetKey, defaultAccent]);

  // หยุดเสียงเมื่อออกจากหน้า
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    speakText(script, accent, rate, () => {
      setIsPlaying(false);
    });
  };

  return (
    <div className="rounded-3xl bg-sky-50/90 border-2 border-sky-200 p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* ปุ่มเล่น/หยุดเสียง */}
        <button
          type="button"
          onClick={handleTogglePlay}
          className={`${
            isPlaying ? "btn-3d-orange" : "btn-3d-blue"
          } px-5 py-3 flex items-center gap-2.5 text-sm sm:text-base`}
        >
          {isPlaying ? (
            <>
              <Square className="w-4 h-4 fill-current" />
              <span>หยุดเสียง</span>
            </>
          ) : (
            <>
              <Volume2 className="w-5 h-5" />
              <span>ฟังเสียงโจทย์</span>
            </>
          )}
        </button>

        {/* แถบคลื่นเสียงเคลื่อนไหวตอนกำลังเล่น */}
        <div className="flex items-center gap-1 h-8 px-2" aria-hidden="true">
          {[0.4, 0.8, 1, 0.6, 0.9, 0.5, 0.75, 0.45].map((h, idx) => (
            <span
              key={idx}
              className={`w-1.5 rounded-full transition-all duration-300 ${
                isPlaying ? "bg-[#F26522] animate-pulse" : "bg-sky-300/70"
              }`}
              style={{
                height: isPlaying ? `${Math.round(h * 28)}px` : "8px",
                animationDelay: `${idx * 90}ms`,
              }}
            />
          ))}
        </div>

        {/* ตัวเลือกสำเนียง US / UK และความเร็ว */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex rounded-xl bg-white border border-sky-200 p-0.5 text-xs font-bold">
            {(["en-US", "en-GB"] as const).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => {
                  setAccent(acc);
                  if (isPlaying) {
                    stopSpeaking();
                    setIsPlaying(false);
                  }
                }}
                className={`px-2.5 py-1 rounded-lg transition-colors ${
                  accent === acc ? "bg-sky-500 text-white" : "text-slate-600 hover:bg-sky-50"
                }`}
              >
                {acc === "en-US" ? "🇺🇸 US" : "🇬🇧 UK"}
              </button>
            ))}
          </div>

          <div className="flex rounded-xl bg-white border border-sky-200 p-0.5 text-xs font-bold">
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setRate(s);
                  if (isPlaying) {
                    stopSpeaking();
                    setIsPlaying(false);
                  }
                }}
                className={`px-2 py-1 rounded-lg transition-colors ${
                  rate === s ? "bg-[#F26522] text-white" : "text-slate-600 hover:bg-orange-50"
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ปุ่มดูสคริปต์เสียง (Transcript) */}
      {canShowTranscript && (
        <div className="pt-1 border-t border-sky-200/80">
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="text-xs font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>ดูสคริปต์เสียง (Transcript)</span>
            {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
          {showTranscript && (
            <p className="mt-2 p-3 rounded-2xl bg-white text-slate-700 text-sm leading-relaxed border border-sky-100">
              “{script}”
            </p>
          )}
        </div>
      )}
    </div>
  );
}
