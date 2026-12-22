"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  Wrench,
  Lightbulb,
  ArrowRight,
  XCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getQuestionById } from "@/data";
import { SKILL_LABELS_TH } from "@/lib/scoring";
import { playClick, playCorrect, playWrong, stopSpeaking } from "@/lib/sound";
import type { SkillType } from "@/types";
import ListeningPlayer from "@/components/ListeningPlayer";

const CHOICE_LETTERS = ["A", "B", "C", "D"] as const;

const SKILL_BADGE_STYLE: Record<SkillType, string> = {
  listening: "bg-sky-50 text-sky-700",
  reading: "bg-emerald-50 text-emerald-700",
  grammar: "bg-violet-50 text-violet-700",
  vocab: "bg-amber-50 text-amber-700",
  speaking: "bg-orange-50 text-[#D85315]",
  writing: "bg-rose-50 text-rose-700",
};

export default function MistakesVaultPage() {
  const { state, resolveMistake } = useApp();

  const [practicing, setPracticing] = useState(false);
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [fixedInSession, setFixedInSession] = useState(0);

  const unresolvedItems = useMemo(() => {
    return state.mistakes
      .filter((m) => !m.resolved)
      .map((m) => ({
        mistake: m,
        question: getQuestionById(m.questionId),
      }))
      .filter((x): x is { mistake: typeof x.mistake; question: NonNullable<typeof x.question> } =>
        Boolean(x.question)
      );
  }, [state.mistakes]);

  const resolvedCount = state.mistakes.filter((m) => m.resolved).length;

  // เก็บรายการข้อสำหรับรอบซ่อมจุดอ่อน (snapshot เพื่อไม่ให้ index กระโดดตอน resolve)
  const [practiceQueue, setPracticeQueue] = useState<typeof unresolvedItems>([]);

  const startPractice = () => {
    if (unresolvedItems.length === 0) return;
    setPracticeQueue(unresolvedItems);
    setPracticeIdx(0);
    setSelectedChoice(null);
    setChecked(false);
    setFixedInSession(0);
    setPracticing(true);
  };

  const currentItem = practiceQueue[practiceIdx];

  const handleCheck = () => {
    if (selectedChoice === null || checked || !currentItem) return;
    stopSpeaking();
    setChecked(true);
    if (selectedChoice === currentItem.question.correctIndex) {
      playCorrect();
      resolveMistake(currentItem.question.id);
      setFixedInSession((c) => c + 1);
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    stopSpeaking();
    if (practiceIdx + 1 < practiceQueue.length) {
      setPracticeIdx((i) => i + 1);
      setSelectedChoice(null);
      setChecked(false);
    } else {
      setPracticing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-600 text-xs font-extrabold mb-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Mistake Vault</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800">คลังข้อผิด &amp; ซ่อมจุดอ่อน</h1>
          <p className="text-sm text-slate-500">
            ทุกข้อที่ตอบผิดจะถูกเก็บไว้อัตโนมัติ กลับมาตอบให้ถูกเพื่อรับ{" "}
            <strong className="text-[#F26522]">+10 XP/ข้อ</strong>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-700">
            ซ่อมแล้ว {resolvedCount} ข้อ
          </div>
          {!practicing && unresolvedItems.length > 0 && (
            <button
              type="button"
              onClick={startPractice}
              className="btn-3d-orange px-5 py-2.5 text-sm flex items-center gap-2"
            >
              <Wrench className="w-4 h-4" />
              <span>ซ่อมจุดอ่อน (+10 XP/ข้อ)</span>
            </button>
          )}
        </div>
      </div>

      {/* โหมดซ่อมจุดอ่อนแบบ Interactive */}
      {practicing && currentItem ? (
        <div className="card-duo p-6 space-y-5 border-orange-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold">
                ซ่อมจุดอ่อน ข้อ {practiceIdx + 1}/{practiceQueue.length}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                TOEIC Part {currentItem.question.toeicPart}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setPracticing(false);
              }}
              className="text-xs font-bold text-slate-400 hover:text-slate-600"
            >
              ออกจากโหมดซ่อม
            </button>
          </div>

          {currentItem.question.audioScript && (
            <ListeningPlayer
              script={currentItem.question.audioScript}
              defaultAccent={currentItem.question.audioAccent || "en-US"}
              canShowTranscript={checked}
              autoResetKey={currentItem.question.id}
            />
          )}

          {currentItem.question.passage && (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
              {currentItem.question.passage}
            </div>
          )}

          <h2 className="text-lg font-extrabold text-slate-800">{currentItem.question.prompt}</h2>

          <div className="grid grid-cols-1 gap-2.5">
            {currentItem.question.choices.map((choice, idx) => {
              const isSelected = selectedChoice === idx;
              const isCorrect = idx === currentItem.question.correctIndex;
              let cls = "btn-3d-white text-left";
              if (checked) {
                if (isCorrect) {
                  cls =
                    "bg-emerald-50 text-emerald-900 font-bold rounded-2xl border-2 border-emerald-500 border-b-4 text-left";
                } else if (isSelected) {
                  cls =
                    "bg-rose-50 text-rose-900 font-bold rounded-2xl border-2 border-rose-500 border-b-4 text-left";
                } else {
                  cls = "bg-white/60 text-slate-400 font-bold rounded-2xl border-2 border-slate-200 text-left";
                }
              } else if (isSelected) {
                cls =
                  "bg-orange-50 text-[#C4470E] font-bold rounded-2xl border-2 border-[#F26522] border-b-4 text-left";
              }
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => {
                    playClick();
                    setSelectedChoice(idx);
                  }}
                  className={`${cls} px-4 py-3 flex items-center gap-3`}
                >
                  <span className="w-7 h-7 rounded-xl bg-slate-100 text-slate-600 text-xs font-black flex items-center justify-center shrink-0">
                    {CHOICE_LETTERS[idx]}
                  </span>
                  <span className="text-sm">{choice}</span>
                </button>
              );
            })}
          </div>

          {!checked ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={selectedChoice === null}
                onClick={handleCheck}
                className={`px-7 py-3 text-sm ${
                  selectedChoice === null
                    ? "bg-slate-200 text-slate-400 font-bold rounded-2xl cursor-not-allowed"
                    : "btn-3d-orange"
                }`}
              >
                ตรวจคำตอบ
              </button>
            </div>
          ) : (
            <div
              className={`rounded-2xl p-4 space-y-2 border-2 ${
                selectedChoice === currentItem.question.correctIndex
                  ? "bg-emerald-50 border-emerald-300"
                  : "bg-rose-50 border-rose-300"
              }`}
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div
                  className={`font-black text-sm flex items-center gap-2 ${
                    selectedChoice === currentItem.question.correctIndex
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }`}
                >
                  {selectedChoice === currentItem.question.correctIndex ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>ซ่อมจุดอ่อนสำเร็จ! ได้รับ +10 XP</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5" />
                      <span>
                        ยังไม่ถูก — เฉลยคือข้อ {CHOICE_LETTERS[currentItem.question.correctIndex]}
                      </span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-3d-green px-5 py-2 text-xs flex items-center gap-1.5"
                >
                  <span>{practiceIdx + 1 < practiceQueue.length ? "ข้อถัดไป" : "เสร็จสิ้น"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-700">{currentItem.question.explanationTh}</p>
              <div className="text-xs text-amber-800 flex items-center gap-1.5 font-semibold">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                <span>ทริค: {currentItem.question.tipTh}</span>
              </div>
            </div>
          )}
        </div>
      ) : unresolvedItems.length === 0 ? (
        /* กรณีไม่มีข้อผิดค้างอยู่ */
        <div className="card-duo p-10 text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-slate-800">
            ยอดเยี่ยม! ไม่มีข้อผิดค้างอยู่ในคลังเลย
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {fixedInSession > 0
              ? `รอบนี้คุณซ่อมจุดอ่อนไปได้ ${fixedInSession} ข้อ (+${fixedInSession * 10} XP)!`
              : "ลองไปลุยด่านใหม่หรือทำ Mini-Mock เพื่อท้าทายตัวเองเพิ่มเติมได้เลย"}
          </p>
          <div className="flex justify-center gap-3 pt-1">
            <Link href="/" className="btn-3d-orange px-6 py-3 text-sm">
              ลุยแผนที่ด่าน
            </Link>
            <Link href="/mock" className="btn-3d-blue px-6 py-3 text-sm">
              สอบ Mini-Mock
            </Link>
          </div>
        </div>
      ) : (
        /* รายการข้อที่ยังไม่ได้ซ่อม */
        <div className="space-y-3">
          {unresolvedItems.map(({ mistake, question }) => (
            <div key={mistake.id} className="card-duo p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                      SKILL_BADGE_STYLE[question.skill] ?? "bg-rose-100 text-rose-600"
                    }`}
                  >
                    {SKILL_LABELS_TH[question.skill] ?? question.skill} • Part {question.toeicPart}
                  </span>
                  <span className="text-xs text-slate-400">
                    {question.questionMode === "speaking" || question.questionMode === "writing"
                      ? `โหมด${question.questionMode === "speaking" ? "การพูด" : "การเขียน"} (ยังไม่ผ่าน)`
                      : `เคยตอบผิด: ข้อ ${CHOICE_LETTERS[mistake.wrongIndex] ?? "A"}`}
                  </span>
                </div>
                <span className="text-xs font-extrabold text-[#F26522]">รอซ่อม (+10 XP)</span>
              </div>
              <div className="font-bold text-slate-800 text-sm sm:text-base">{question.prompt}</div>
              <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 px-3.5 py-2 text-xs text-amber-900 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  <strong>ทริคจำ:</strong> {question.tipTh}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
