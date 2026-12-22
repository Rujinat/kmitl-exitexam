"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  PenLine,
  CheckCircle2,
  Eye,
  EyeOff,
  Send,
  Sparkles,
} from "lucide-react";

export interface WritingSubmitResult {
  passed: boolean;
  matchedKeywords: string[];
  wordCount: number;
  text: string;
}

interface WritingBoxProps {
  keywords: string[];
  minWords?: number;
  sampleAnswer?: string;
  disabled?: boolean;
  autoResetKey?: string;
  onSubmit: (result: WritingSubmitResult) => void;
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;
}

/**
 * คอมโพเนนต์ฝึกเขียน TOEIC Writing (ฟรี 100%)
 * - นับจำนวนคำแบบเรียลไทม์เทียบกับ minWords
 * - แสดง Chip คำสำคัญ (keywords) เปลี่ยนเป็นสีเขียวทันทีเมื่อพิมพ์ครบ
 * - มีปุ่มดูตัวอย่างคำตอบ (Sample Answer) หลังส่งคำตอบแล้ว
 */
export default function WritingBox({
  keywords,
  minWords = 8,
  sampleAnswer,
  disabled = false,
  autoResetKey,
  onSubmit,
}: WritingBoxProps) {
  const [text, setText] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showSample, setShowSample] = useState<boolean>(false);

  // รีเซ็ตเมื่อเปลี่ยนข้อ
  useEffect(() => {
    setText("");
    setSubmitted(false);
    setShowSample(false);
  }, [autoResetKey]);

  const analysis = useMemo(() => {
    const wordCount = countWords(text);
    const lowerText = text.toLowerCase();

    const matchedKeywords = keywords.filter((kw) =>
      lowerText.includes(kw.trim().toLowerCase())
    );
    const requiredKeywordCount =
      keywords.length <= 1 ? keywords.length : Math.ceil(keywords.length * 0.6);
    const enoughWords = wordCount >= minWords;
    const enoughKeywords = matchedKeywords.length >= requiredKeywordCount;

    return {
      wordCount,
      matchedKeywords,
      requiredKeywordCount,
      enoughWords,
      enoughKeywords,
      passed: enoughWords && enoughKeywords,
    };
  }, [text, keywords, minWords]);

  const handleSubmit = () => {
    if (disabled || analysis.wordCount === 0) return;
    setSubmitted(true);
    onSubmit({
      passed: analysis.passed,
      matchedKeywords: analysis.matchedKeywords,
      wordCount: analysis.wordCount,
      text: text.trim(),
    });
  };

  return (
    <div className="rounded-3xl bg-white border-2 border-orange-200/90 p-5 sm:p-6 shadow-sm space-y-4">
      {/* หัวข้อ + ป้ายนับจำนวนคำ */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#F26522]">
          <PenLine className="w-4 h-4" />
          <span>เขียนประโยค / อีเมลสั้นภาษาอังกฤษ</span>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-black border ${
            analysis.enoughWords
              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
              : "bg-slate-100 text-slate-600 border-slate-200"
          }`}
        >
          {analysis.wordCount} / {minWords} คำขึ้นไป
        </span>
      </div>

      {/* Keyword chips */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-bold text-slate-500">
          คำสำคัญที่ควรใส่ (ใช้อย่างน้อย {analysis.requiredKeywordCount}/{keywords.length} คำ):
        </div>
        <div className="flex flex-wrap gap-2">
          {keywords.map((kw) => {
            const matched = analysis.matchedKeywords.includes(kw);
            return (
              <span
                key={kw}
                className={`px-3 py-1 rounded-full text-xs font-extrabold border inline-flex items-center gap-1 transition-all ${
                  matched
                    ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                    : "bg-[#FFFBF7] text-slate-600 border-orange-200"
                }`}
              >
                {matched && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                <span>{kw}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Textarea */}
      <textarea
        rows={4}
        disabled={disabled || submitted}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your English sentence or short business email here..."
        className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] focus:outline-none text-sm sm:text-[15px] leading-relaxed font-medium text-slate-800 bg-[#FFFBF7] resize-y disabled:opacity-75"
      />

      {/* สถานะและปุ่มส่งคำตอบ */}
      {!disabled && !submitted && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#F26522]" />
            <span>
              {analysis.passed
                ? "ครบทั้งจำนวนคำและคีย์เวิร์ดแล้ว กดส่งได้เลย!"
                : `ขาดอีก ${Math.max(0, minWords - analysis.wordCount)} คำ / คีย์เวิร์ด ${analysis.matchedKeywords.length}/${analysis.requiredKeywordCount}`}
            </span>
          </div>

          <button
            type="button"
            disabled={analysis.wordCount === 0}
            onClick={handleSubmit}
            className={`px-5 py-2.5 text-sm inline-flex items-center gap-2 shrink-0 ${
              analysis.wordCount > 0
                ? "btn-3d-orange"
                : "bg-slate-200 text-slate-400 font-bold rounded-2xl cursor-not-allowed"
            }`}
          >
            <Send className="w-4 h-4" />
            <span>ส่งคำตอบตรวจงานเขียน</span>
          </button>
        </div>
      )}

      {/* ปุ่มเปิด/ซ่อนตัวอย่างคำตอบหลังส่งแล้ว */}
      {(submitted || disabled) && sampleAnswer && (
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => setShowSample((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#D85315] border border-orange-200 text-xs font-extrabold transition-colors"
          >
            {showSample ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showSample ? "ซ่อนตัวอย่างคำตอบ" : "ดูตัวอย่างคำตอบ (Sample Answer)"}</span>
          </button>

          {showSample && (
            <div className="rounded-2xl bg-[#FFFBF7] border border-orange-200 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-1">
              <div className="text-[11px] font-black text-[#F26522] uppercase">
                Sample Answer
              </div>
              <p className="font-semibold whitespace-pre-line">{sampleAnswer}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
