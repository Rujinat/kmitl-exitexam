"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Mic,
  MicOff,
  Volume2,
  CheckCircle2,
  AlertCircle,
  Keyboard,
  RotateCcw,
  Send,
} from "lucide-react";
import { speakText, stopSpeaking } from "@/lib/sound";

// Minimal local types for Web Speech Recognition API (browser-only, zero external deps)
interface SpeechRecognitionResultItem {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  0: SpeechRecognitionResultItem;
  isFinal: boolean;
  length: number;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionErrorEventLike {
  error?: string;
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

export interface SpeakingSubmitResult {
  passed: boolean;
  matchPercent: number;
  transcript: string;
}

interface SpeakingRecorderProps {
  targetText: string;
  accent?: "en-US" | "en-GB";
  disabled?: boolean;
  autoResetKey?: string;
  onSubmit: (result: SpeakingSubmitResult) => void;
}

/** ลบเครื่องหมายวรรคตอนและแปลงเป็นตัวพิมพ์เล็กเพื่อเทียบคำต่อคำ */
function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9']/g, "");
}

function tokenize(text: string): string[] {
  return text
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => normalizeWord(w).length > 0);
}

/**
 * คอมโพเนนต์ฝึกพูด TOEIC Speaking (ฟรี 100%)
 * - ใช้ Web Speech Recognition API (lang: "en-US")
 * - มี Fallback พิมพ์ประโยคแทน สำหรับเบราว์เซอร์ที่ไม่รองรับไมค์
 * - ตรวจเทียบคำที่พูด/พิมพ์กับประโยคต้นแบบแบบเรียลไทม์ (% Word Match)
 */
export default function SpeakingRecorder({
  targetText,
  accent = "en-US",
  disabled = false,
  autoResetKey,
  onSubmit,
}: SpeakingRecorderProps) {
  const [supported, setSupported] = useState<boolean>(true);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isPlayingSample, setIsPlayingSample] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>("");
  const [useTypingFallback, setUseTypingFallback] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  // ตรวจสอบว่าเบราว์เซอร์รองรับ SpeechRecognition หรือไม่
  useEffect(() => {
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const isAvailable = Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
    setSupported(isAvailable);
    if (!isAvailable) {
      setUseTypingFallback(true);
    }
  }, []);

  // รีเซ็ตสถานะเมื่อเปลี่ยนข้อ
  useEffect(() => {
    recognitionRef.current?.stop();
    setIsRecording(false);
    setIsPlayingSample(false);
    setTranscript("");
    setMicError(null);
    return () => {
      recognitionRef.current?.stop();
      stopSpeaking();
    };
  }, [autoResetKey, targetText]);

  // คำนวณคำที่ตรง (Matched) และคำที่ยังขาด (Missed)
  const wordCheck = useMemo(() => {
    const targetWords = tokenize(targetText);
    const spokenSet = new Set(tokenize(transcript).map(normalizeWord));

    const items = targetWords.map((raw) => {
      const clean = normalizeWord(raw);
      return { raw, matched: spokenSet.has(clean) };
    });

    const matchedCount = items.filter((item) => item.matched).length;
    const matchPercent =
      targetWords.length > 0 ? Math.round((matchedCount / targetWords.length) * 100) : 0;

    return { items, matchedCount, total: targetWords.length, matchPercent };
  }, [targetText, transcript]);

  const handlePlaySample = () => {
    if (isPlayingSample) {
      stopSpeaking();
      setIsPlayingSample(false);
      return;
    }
    setIsPlayingSample(true);
    speakText(targetText, accent, 0.9, () => setIsPlayingSample(false));
  };

  const handleToggleRecord = async () => {
    if (disabled) return;
    setMicError(null);

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setSupported(false);
      setUseTypingFallback(true);
      setMicError("เบราว์เซอร์นี้ไม่รองรับการอัดเสียง (แนะนำใช้ Chrome/Edge) — พิมพ์ประโยคแทนได้ด้านล่าง");
      return;
    }

    stopSpeaking();
    setIsPlayingSample(false);

    // 1) ขอสิทธิ์ไมโครโฟนผ่าน getUserMedia ก่อนเพื่อให้เบราว์เซอร์เด้งป๊อปอัพขออนุญาตชัดเจน
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // ปิด track ชั่วคราวทันที แล้วส่งไม้ต่อให้ SpeechRecognition
        stream.getTracks().forEach((track) => track.stop());
      } catch (err) {
        const errName = err instanceof DOMException ? err.name : "";
        setIsRecording(false);
        setUseTypingFallback(true);
        if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
          setMicError(
            "ไมค์ถูกบล็อกอยู่ — กดไอคอนรูปแม่กุญแจ/ตั้งค่าข้างช่อง URL ด้านบน แล้วเปลี่ยน Microphone เป็น Allow จากนั้นลองกดใหม่ (หรือพิมพ์แทนได้ด้านล่าง)"
          );
        } else if (errName === "NotFoundError" || errName === "DevicesNotFoundError") {
          setMicError(
            "ไม่พบไมโครโฟนในอุปกรณ์นี้ — ลองเสียบไมค์/หูฟัง หรือพิมพ์ประโยคแทนได้ด้านล่าง"
          );
        } else if (errName === "NotReadableError" || errName === "TrackStartError") {
          setMicError(
            "ไมโครโฟนกำลังถูกแอปอื่นใช้งานอยู่ — ปิดแอปที่ใช้ไมค์แล้วลองใหม่อีกครั้ง"
          );
        } else {
          setMicError(
            "เปิดไมโครโฟนไม่สำเร็จ กรุณาตรวจสอบสิทธิ์ไมค์ในเบราว์เซอร์ หรือพิมพ์ประโยคแทนด้านล่าง"
          );
        }
        return;
      }
    }

    // 2) เริ่มฟังเสียงด้วย Web Speech Recognition API
    try {
      const recognition = new SpeechRec();
      recognition.lang = accent === "en-GB" ? "en-GB" : "en-US";
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const parts: string[] = [];
        for (let i = 0; i < event.results.length; i += 1) {
          parts.push(event.results[i][0].transcript);
        }
        setTranscript(parts.join(" ").trim());
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        setIsRecording(false);
        const code = event?.error || "";
        if (code === "aborted") {
          return;
        }
        if (code === "not-allowed" || code === "service-not-allowed") {
          setUseTypingFallback(true);
          setMicError(
            "เบราว์เซอร์ไม่อนุญาตให้ใช้ระบบรับเสียง — กดตั้งค่าข้างช่อง URL อนุญาตไมค์ หรือเปิดด้วย Google Chrome / Microsoft Edge"
          );
        } else if (code === "audio-capture") {
          setUseTypingFallback(true);
          setMicError("จับสัญญาณเสียงจากไมค์ไม่ได้ — ตรวจสอบว่าเสียบไมค์แล้ว หรือสลับไปพิมพ์แทน");
        } else if (code === "no-speech") {
          setMicError("ไม่ได้ยินเสียงพูด — ลองกดพูดใหม่และพูดใกล้ไมค์ขึ้นอีกนิดครับ");
        } else if (code === "network") {
          setUseTypingFallback(true);
          setMicError(
            "เชื่อมต่อบริการแปลงเสียงไม่ได้ (Brave หรือบางเครือข่ายมักบล็อกบริการนี้ — แนะนำใช้ Chrome/Edge หรือพิมพ์แทนด้านล่าง)"
          );
        } else {
          setUseTypingFallback(true);
          setMicError(`รับเสียงไม่สำเร็จ (${code || "unknown"}) — ลองอีกครั้งหรือพิมพ์ประโยคแทนด้านล่าง`);
        }
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
      setTranscript("");
      setIsRecording(true);
      recognition.start();
    } catch {
      setIsRecording(false);
      setUseTypingFallback(true);
      setMicError("เริ่มอัดเสียงไม่สำเร็จ กรุณาลองอีกครั้งหรือใช้โหมดพิมพ์แทนด้านล่าง");
    }
  };

  const handleSubmit = () => {
    if (disabled || !transcript.trim()) return;
    recognitionRef.current?.stop();
    setIsRecording(false);
    stopSpeaking();
    onSubmit({
      passed: wordCheck.matchPercent >= 60,
      matchPercent: wordCheck.matchPercent,
      transcript: transcript.trim(),
    });
  };

  const hasInput = transcript.trim().length > 0;

  return (
    <div className="rounded-3xl bg-white border-2 border-orange-200/90 p-5 sm:p-6 shadow-sm space-y-5">
      {/* หัวข้อและเปอร์เซ็นต์ความตรงคำ */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#F26522]">
          <Mic className="w-4 h-4" />
          <span>อ่านออกเสียงประโยคเป้าหมาย (ผ่านเกณฑ์ 60%+)</span>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-black border ${
            wordCheck.matchPercent >= 60
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : hasInput
              ? "bg-orange-50 text-[#D85315] border-orange-200"
              : "bg-slate-100 text-slate-500 border-slate-200"
          }`}
        >
          Word Match: {wordCheck.matchPercent}%
        </span>
      </div>

      {/* ประโยคเป้าหมายพร้อมไฮไลต์คำเขียว (ตรง) / ส้มเทา (ยังขาด) */}
      <div className="rounded-2xl bg-[#FFFBF7] border border-orange-200/70 p-4 space-y-2">
        <div className="flex flex-wrap gap-x-2 gap-y-1.5 text-base sm:text-lg font-extrabold leading-relaxed">
          {wordCheck.items.map((item, idx) => (
            <span
              key={`${item.raw}-${idx}`}
              className={`px-1.5 py-0.5 rounded-lg transition-colors ${
                !hasInput
                  ? "text-slate-800"
                  : item.matched
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-orange-100/80 text-orange-800 underline decoration-dotted decoration-orange-400"
              }`}
            >
              {item.raw}
            </span>
          ))}
        </div>

        {hasInput && (
          <div className="text-[11px] font-bold text-slate-500">
            ตรงกัน {wordCheck.matchedCount} / {wordCheck.total} คำ
            {wordCheck.matchPercent >= 60 ? " — ผ่านเกณฑ์แล้ว!" : " — ลองพูดเพิ่มคำที่ไฮไลต์สีส้ม"}
          </div>
        )}
      </div>

      {/* ปุ่มฟังเสียงตัวอย่าง + ปุ่มไมโครโฟน */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handlePlaySample}
          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold border-2 inline-flex items-center gap-2 transition-all ${
            isPlayingSample
              ? "bg-orange-100 text-[#D85315] border-[#F26522]"
              : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
          }`}
        >
          <Volume2 className={`w-4 h-4 ${isPlayingSample ? "animate-pulse" : ""}`} />
          <span>{isPlayingSample ? "กำลังเล่นเสียง..." : "ฟังเสียงตัวอย่าง"}</span>
        </button>

        {supported && (
          <button
            type="button"
            disabled={disabled}
            onClick={handleToggleRecord}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 transition-all ${
              disabled
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : isRecording
                ? "bg-rose-500 text-white shadow-md shadow-rose-200 animate-pulse border-2 border-rose-600"
                : "btn-3d-orange"
            }`}
          >
            {isRecording ? (
              <>
                <MicOff className="w-4 h-4" />
                <span>กำลังฟัง... กดเพื่อหยุด</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>{hasInput ? "พูดใหม่อีกครั้ง" : "กดพูดผ่านไมค์"}</span>
              </>
            )}
          </button>
        )}

        <button
          type="button"
          disabled={disabled}
          onClick={() => setUseTypingFallback((v) => !v)}
          className="px-3.5 py-2.5 rounded-2xl text-xs font-bold text-slate-500 hover:text-[#F26522] border border-dashed border-slate-300 inline-flex items-center gap-1.5 transition-colors"
        >
          <Keyboard className="w-3.5 h-3.5" />
          <span>{useTypingFallback ? "ซ่อนช่องพิมพ์" : "พิมพ์ประโยคที่ฝึกพูดแทนได้"}</span>
        </button>
      </div>

      {/* ข้อความแจ้งเตือนกรณีไม่รองรับไมค์หรือไมค์มีปัญหา */}
      {!supported && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs font-bold text-amber-800 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
          <span>เบราว์เซอร์นี้ไม่รองรับ Web Speech Recognition — พิมพ์ประโยคที่ฝึกพูดแทนได้เลย</span>
        </div>
      )}

      {micError && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <span>{micError}</span>
        </div>
      )}

      {/* แสดงผลคำที่ระบบได้ยิน (Transcript) */}
      {hasInput && !useTypingFallback && (
        <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs sm:text-sm space-y-1">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-400">
            <span>เสียงที่ระบบจับได้ (Transcript):</span>
            {!disabled && (
              <button
                type="button"
                onClick={() => setTranscript("")}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-rose-600"
              >
                <RotateCcw className="w-3 h-3" />
                <span>ล้าง</span>
              </button>
            )}
          </div>
          <p className="font-bold text-slate-700">&ldquo;{transcript}&rdquo;</p>
        </div>
      )}

      {/* ช่องพิมพ์สำรอง (Fallback Text Input) */}
      {useTypingFallback && (
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 block">
            พิมพ์ประโยคที่ฝึกพูดแทนได้:
          </label>
          <input
            type="text"
            disabled={disabled}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Type the target sentence here..."
            className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] focus:outline-none text-sm font-semibold text-slate-800 bg-[#FFFBF7] disabled:opacity-60"
          />
        </div>
      )}

      {/* ปุ่มส่งคำตอบตรวจเสียง */}
      {!disabled && (
        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
            {wordCheck.matchPercent >= 60 ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-600">พร้อมส่งแล้ว! ความแม่นยำผ่านเกณฑ์</span>
              </>
            ) : (
              <span>พูดหรือพิมพ์ให้ตรงอย่างน้อย 60% ของประโยค</span>
            )}
          </div>

          <button
            type="button"
            disabled={!hasInput}
            onClick={handleSubmit}
            className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 shrink-0 ${
              hasInput
                ? "btn-3d-orange"
                : "bg-slate-200 text-slate-400 font-bold rounded-2xl cursor-not-allowed"
            }`}
          >
            <Send className="w-4 h-4" />
            <span>ส่งคำตอบตรวจเสียง</span>
          </button>
        </div>
      )}
    </div>
  );
}
