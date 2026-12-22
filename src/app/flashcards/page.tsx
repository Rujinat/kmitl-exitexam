"use client";

import React, { useMemo, useState } from "react";
import { Volume2, Check, RotateCcw, ChevronLeft, ChevronRight, Layers, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { FLASHCARDS } from "@/data";
import { CefrLevel } from "@/types";
import { playClick, playCorrect, speakText, stopSpeaking } from "@/lib/sound";

type FilterType = "ALL" | CefrLevel | "UNLEARNED";

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "ALL", label: "ทั้งหมด" },
  { key: "A1", label: "A1 (เริ่มต้น)" },
  { key: "A2", label: "A2" },
  { key: "A2+", label: "A2+" },
  { key: "B1", label: "B1" },
  { key: "B1+", label: "B1+" },
  { key: "UNLEARNED", label: "ยังไม่จำ" },
];

export default function FlashcardsPage() {
  const { state, toggleKnownFlashcard } = useApp();
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    return FLASHCARDS.filter((c) => {
      if (filter === "ALL") return true;
      if (filter === "UNLEARNED") return !state.knownFlashcards.includes(c.id);
      return c.level === filter;
    });
  }, [filter, state.knownFlashcards]);

  const safeIdx = Math.min(cardIdx, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIdx];
  const isKnown = currentCard ? state.knownFlashcards.includes(currentCard.id) : false;

  const masteryPct = Math.round((state.knownFlashcards.length / Math.max(1, FLASHCARDS.length)) * 100);

  const goCard = (delta: number) => {
    stopSpeaking();
    playClick();
    setFlipped(false);
    setCardIdx((prev) => {
      if (filteredCards.length === 0) return 0;
      return (prev + delta + filteredCards.length) % filteredCards.length;
    });
  };

  const handleMarkKnown = () => {
    if (!currentCard) return;
    if (!isKnown) {
      playCorrect();
    } else {
      playClick();
    }
    toggleKnownFlashcard(currentCard.id);
    if (!isKnown && filteredCards.length > 1) {
      setTimeout(() => {
        setFlipped(false);
        setCardIdx((prev) => (prev + 1) % filteredCards.length);
      }, 220);
    }
  };

  const handleSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    speakText(text, "en-US", 0.95);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Header + Mastery Progress */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold mb-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>{FLASHCARDS.length} High-Frequency TOEIC Vocabulary (A1 → B1+)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">แฟลชการ์ดคำศัพท์ TOEIC</h1>
          </div>
          <div className="text-sm font-extrabold text-[#F26522]">
            จำได้แล้ว {state.knownFlashcards.length} / {FLASHCARDS.length} คำ ({masteryPct}%)
          </div>
        </div>

        <div className="h-3.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#58CC02] to-emerald-400 transition-all duration-500"
            style={{ width: `${masteryPct}%` }}
          />
        </div>
      </div>

      {/* ตัวกรองระดับ CEFR */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => {
              setFilter(f.key);
              setCardIdx(0);
              setFlipped(false);
            }}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 transition-all ${
              filter === f.key
                ? "bg-[#F26522] text-white border-[#C4470E]"
                : "bg-white text-slate-600 border-slate-200 hover:border-orange-300"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 3D Flip Card */}
      {!currentCard ? (
        <div className="card-duo p-10 text-center space-y-3">
          <Sparkles className="w-10 h-10 text-emerald-500 mx-auto" />
          <h2 className="text-xl font-black text-slate-800">จำคำศัพท์ในหมวดนี้ครบทุกคำแล้ว!</h2>
          <button
            type="button"
            onClick={() => setFilter("ALL")}
            className="btn-3d-orange px-6 py-2.5 text-sm"
          >
            ดูคำศัพท์ทั้งหมด
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="text-center text-xs font-extrabold text-slate-400">
            การ์ดที่ {safeIdx + 1} จาก {filteredCards.length} • คลิกที่การ์ดเพื่อพลิกดูความหมาย
          </div>

          <div
            className="perspective-1000 w-full h-80 sm:h-96 cursor-pointer select-none"
            onClick={() => {
              playClick();
              setFlipped((v) => !v);
            }}
          >
            <div
              className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                flipped ? "rotate-y-180" : ""
              }`}
            >
              {/* ด้านหน้า (Front: คำศัพท์ + คำอ่าน + ปุ่มฟังเสียง) */}
              <div className="absolute inset-0 backface-hidden card-duo p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-white via-white to-orange-50/50 border-orange-200/90 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold">
                      {currentCard.level}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold">
                      {currentCard.category}
                    </span>
                  </div>
                  {isKnown && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> จำได้แล้ว
                    </span>
                  )}
                </div>

                <div className="text-center space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-widest text-slate-400">
                    {currentCard.partOfSpeech}
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-slate-800 tracking-tight">
                    {currentCard.word}
                  </div>
                  <div className="text-base text-slate-400 font-semibold">{currentCard.phonetic}</div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={(e) => handleSpeak(e, currentCard.word)}
                      className="btn-3d-blue px-5 py-2.5 text-sm inline-flex items-center gap-2"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>ฟังการออกเสียง</span>
                    </button>
                  </div>
                </div>

                <div className="text-center text-xs font-bold text-slate-400">
                  แตะการ์ดเพื่อพลิกดูคำแปลและตัวอย่างประโยค ↻
                </div>
              </div>

              {/* ด้านหลัง (Back: ความหมายไทย + ประโยคตัวอย่าง) */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 card-duo p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#F26522] to-[#FF8A4C] text-white border-[#C4470E] shadow-md">
                <div className="flex items-center justify-between text-xs font-extrabold text-orange-100">
                  <span>
                    {currentCard.word} ({currentCard.partOfSpeech})
                  </span>
                  <span>{currentCard.level}</span>
                </div>

                <div className="text-center space-y-4">
                  <div className="text-2xl sm:text-3xl font-black leading-snug">
                    {currentCard.meaningTh}
                  </div>

                  <div className="rounded-2xl bg-white/15 backdrop-blur-sm p-4 text-left space-y-1.5 border border-white/25">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                        “{currentCard.exampleEn}”
                      </p>
                      <button
                        type="button"
                        onClick={(e) => handleSpeak(e, currentCard.exampleEn)}
                        className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0"
                        aria-label="ฟังประโยคตัวอย่าง"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-orange-50">{currentCard.exampleTh}</p>
                  </div>
                </div>

                <div className="text-center text-xs font-bold text-orange-100">
                  แตะเพื่อพลิกกลับ ↻
                </div>
              </div>
            </div>
          </div>

          {/* ปุ่มควบคุมด้านล่าง */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goCard(-1)}
              className="btn-3d-white px-4 py-3 flex items-center gap-1 text-sm"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="hidden sm:inline">ก่อนหน้า</span>
            </button>

            <div className="flex items-center gap-2.5 flex-1 justify-center">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  goCard(1);
                }}
                className="btn-3d-white px-4 sm:px-5 py-3 text-sm flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4 text-slate-500" />
                <span>ทบทวนอีก</span>
              </button>
              <button
                type="button"
                onClick={handleMarkKnown}
                className={`${
                  isKnown ? "btn-3d-white text-emerald-600 border-emerald-300" : "btn-3d-green"
                } px-5 sm:px-6 py-3 text-sm flex items-center gap-1.5`}
              >
                <Check className="w-4 h-4" />
                <span>{isKnown ? "จำได้แล้ว ✓" : "จำได้แล้ว (+2 XP)"}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => goCard(1)}
              className="btn-3d-white px-4 py-3 flex items-center gap-1 text-sm"
            >
              <span className="hidden sm:inline">ถัดไป</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
