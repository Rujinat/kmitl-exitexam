"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Timer,
  Play,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Award,
  Lightbulb,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MOCK_QUESTIONS } from "@/data";
import { calculateEstimatedToeic, getSkillAccuracy } from "@/lib/scoring";
import { playClick, playLevelUp, stopSpeaking } from "@/lib/sound";
import { SkillStat, SkillType } from "@/types";
import ListeningPlayer from "@/components/ListeningPlayer";

const TOTAL_TIME_SEC = 12 * 60; // 12 นาที
const CHOICE_LETTERS = ["A", "B", "C", "D"] as const;

const SKILL_LABELS: Record<SkillType, string> = {
  vocab: "Vocabulary",
  grammar: "Grammar",
  reading: "Reading",
  listening: "Listening",
};

export default function MiniMockPage() {
  const { recordMockAttempt } = useApp();

  const [phase, setPhase] = useState<"intro" | "exam" | "result">("intro");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_TIME_SEC);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // ผลลัพธ์หลังส่งข้อสอบ
  const [resultSummary, setResultSummary] = useState<{
    score: number;
    estimatedToeic: number;
    timeSpentSec: number;
    breakdown: Record<SkillType, SkillStat>;
  } | null>(null);

  const submitExam = useCallback(() => {
    stopSpeaking();
    let score = 0;
    const breakdown: Record<SkillType, SkillStat> = {
      vocab: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
    };
    const mistakes: { questionId: string; wrongIndex: number }[] = [];

    for (const q of MOCK_QUESTIONS) {
      breakdown[q.skill].total += 1;
      const chosen = answers[q.id];
      if (chosen === q.correctIndex) {
        score += 1;
        breakdown[q.skill].correct += 1;
      } else {
        mistakes.push({ questionId: q.id, wrongIndex: chosen ?? 0 });
      }
    }

    const estimatedToeic = calculateEstimatedToeic(breakdown, 0, []);
    const timeSpentSec = Math.max(1, TOTAL_TIME_SEC - secondsLeft);

    recordMockAttempt(
      {
        score,
        totalQuestions: MOCK_QUESTIONS.length,
        estimatedToeic,
        timeSpentSec,
        skillBreakdown: breakdown,
      },
      mistakes
    );

    setResultSummary({ score, estimatedToeic, timeSpentSec, breakdown });
    playLevelUp();
    setPhase("result");
  }, [answers, recordMockAttempt, secondsLeft]);

  // ตัวนับเวลาถอยหลัง 12 นาที
  useEffect(() => {
    if (phase !== "exam") return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, secondsLeft, submitExam]);

  const startExam = () => {
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(TOTAL_TIME_SEC);
    setResultSummary(null);
    setExpandedId(null);
    setPhase("exam");
  };

  // ===== หน้า Intro =====
  if (phase === "intro") {
    return (
      <div className="max-w-2xl mx-auto card-duo p-6 sm:p-8 text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-sky-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-sky-200">
          <Timer className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <div className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-700 text-xs font-extrabold">
            KMITL Exit Exam Simulator
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
            Mini-Mock Exam (16 ข้อ • 12 นาที)
          </h1>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            จำลองบรรยากาศสอบจริง ครบทั้ง 4 ทักษะ (Vocab, Grammar, Reading, Listening)
            ประเมินคะแนน TOEIC ทันทีพร้อมเฉลยภาษาไทยละเอียดทุกข้อ
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {(["vocab", "grammar", "reading", "listening"] as SkillType[]).map((sk) => {
            const count = MOCK_QUESTIONS.filter((q) => q.skill === sk).length;
            return (
              <div key={sk} className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs font-bold text-slate-400">{SKILL_LABELS[sk]}</div>
                <div className="text-lg font-black text-slate-800 mt-0.5">{count} ข้อ</div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={startExam}
          className="btn-3d-orange px-8 py-4 text-base inline-flex items-center gap-2"
        >
          <Play className="w-5 h-5 fill-current" />
          <span>เริ่มจับเวลาทำข้อสอบ</span>
        </button>
      </div>
    );
  }

  // ===== หน้า Result =====
  if (phase === "result" && resultSummary) {
    const mins = Math.floor(resultSummary.timeSpentSec / 60);
    const secs = resultSummary.timeSpentSec % 60;

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="card-duo p-6 sm:p-8 bg-gradient-to-br from-white via-orange-50/40 to-amber-50/50 border-orange-200 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-[#F26522] text-white flex items-center justify-center shrink-0">
                <Award className="w-9 h-9" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#F26522] uppercase">
                  Mini-Mock Completed!
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
                  คะแนนคาดการณ์ {resultSummary.estimatedToeic} / 990
                </h1>
                <p className="text-sm text-slate-500">
                  ทำถูก {resultSummary.score}/{MOCK_QUESTIONS.length} ข้อ • ใช้เวลา {mins}:
                  {String(secs).padStart(2, "0")} นาที
                </p>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={startExam}
                className="btn-3d-white px-4 py-2.5 text-sm flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>สอบใหม่</span>
              </button>
              <Link href="/dashboard" className="btn-3d-orange px-5 py-2.5 text-sm">
                ดูแดชบอร์ด
              </Link>
            </div>
          </div>

          {/* 4-Skill Breakdown Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(["vocab", "grammar", "reading", "listening"] as SkillType[]).map((sk) => {
              const stat = resultSummary.breakdown[sk];
              const pct = getSkillAccuracy(stat);
              return (
                <div key={sk} className="rounded-2xl bg-white border border-slate-200 p-3.5 space-y-1.5">
                  <div className="flex justify-between text-xs font-extrabold">
                    <span className="text-slate-700">{SKILL_LABELS[sk]}</span>
                    <span className="text-[#F26522]">
                      {pct}% ({stat.correct}/{stat.total})
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F26522]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* เฉลยละเอียดทุกข้อ (Expandable) */}
        <div className="space-y-3">
          <h2 className="text-lg font-black text-slate-800">เฉลยละเอียดและทริคภาษาไทยทุกข้อ</h2>
          {MOCK_QUESTIONS.map((q, i) => {
            const chosen = answers[q.id];
            const isRight = chosen === q.correctIndex;
            const isOpen = expandedId === q.id;
            return (
              <div key={q.id} className="card-duo overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : q.id)}
                  className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {isRight ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-400">
                        ข้อ {i + 1} • Part {q.toeicPart} • {SKILL_LABELS[q.skill]}
                      </div>
                      <div className="font-bold text-sm text-slate-800 truncate">{q.prompt}</div>
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-2.5 bg-slate-50/60 text-sm">
                    <div className="flex flex-wrap gap-3 text-xs font-bold">
                      <span>
                        คำตอบของคุณ:{" "}
                        <strong className={isRight ? "text-emerald-600" : "text-rose-600"}>
                          {chosen !== undefined
                            ? `${CHOICE_LETTERS[chosen]}. ${q.choices[chosen]}`
                            : "ไม่ได้ตอบ"}
                        </strong>
                      </span>
                      <span>
                        เฉลย:{" "}
                        <strong className="text-emerald-600">
                          {CHOICE_LETTERS[q.correctIndex]}. {q.choices[q.correctIndex]}
                        </strong>
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{q.explanationTh}</p>
                    <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 flex items-start gap-1.5">
                      <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>ทริค TOEIC:</strong> {q.tipTh}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ===== หน้าทำข้อสอบ (Exam) =====
  const q = MOCK_QUESTIONS[currentIdx];
  const minsLeft = Math.floor(secondsLeft / 60);
  const secsLeft = secondsLeft % 60;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* พื้นที่โจทย์ */}
      <div className="lg:col-span-8 card-duo p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold">
              ข้อ {currentIdx + 1} / {MOCK_QUESTIONS.length}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
              Part {q.toeicPart} • {SKILL_LABELS[q.skill]}
            </span>
          </div>

          {/* นาฬิกานับถอยหลัง */}
          <div
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl font-black text-sm ${
              secondsLeft <= 120
                ? "bg-rose-100 text-rose-600 animate-pulse"
                : "bg-sky-50 text-sky-700"
            }`}
          >
            <Timer className="w-4 h-4" />
            <span>
              {String(minsLeft).padStart(2, "0")}:{String(secsLeft).padStart(2, "0")}
            </span>
          </div>
        </div>

        {q.audioScript && (
          <ListeningPlayer
            script={q.audioScript}
            defaultAccent={q.audioAccent || "en-US"}
            canShowTranscript={false}
            autoResetKey={q.id}
          />
        )}

        {q.passage && (
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
            {q.passage}
          </div>
        )}

        <h2 className="text-base sm:text-lg font-extrabold text-slate-800">{q.prompt}</h2>

        <div className="grid grid-cols-1 gap-2.5">
          {q.choices.map((choice, idx) => {
            const selected = answers[q.id] === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  playClick();
                  setAnswers((prev) => ({ ...prev, [q.id]: idx }));
                }}
                className={`px-4 py-3.5 rounded-2xl text-left flex items-center gap-3 transition-all font-bold ${
                  selected
                    ? "bg-orange-50 text-[#C4470E] border-2 border-[#F26522] border-b-4"
                    : "btn-3d-white"
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                    selected ? "bg-[#F26522] text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {CHOICE_LETTERS[idx]}
                </span>
                <span className="text-sm sm:text-base">{choice}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => {
              stopSpeaking();
              setCurrentIdx((i) => Math.max(0, i - 1));
            }}
            className="btn-3d-white px-5 py-2.5 text-sm disabled:opacity-40"
          >
            ข้อก่อนหน้า
          </button>

          {currentIdx + 1 < MOCK_QUESTIONS.length ? (
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setCurrentIdx((i) => i + 1);
              }}
              className="btn-3d-orange px-6 py-2.5 text-sm"
            >
              ข้อถัดไป
            </button>
          ) : (
            <button
              type="button"
              onClick={submitExam}
              className="btn-3d-green px-6 py-2.5 text-sm"
            >
              ส่งข้อสอบ ({answeredCount}/{MOCK_QUESTIONS.length})
            </button>
          )}
        </div>
      </div>

      {/* Question Number Palette */}
      <aside className="lg:col-span-4 card-duo p-5 space-y-4 lg:sticky lg:top-7">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-800">กระดาษคำตอบ</h3>
          <span className="text-xs font-bold text-slate-400">
            ตอบแล้ว {answeredCount}/{MOCK_QUESTIONS.length}
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {MOCK_QUESTIONS.map((item, idx) => {
            const isAnswered = answers[item.id] !== undefined;
            const isCurrent = idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setCurrentIdx(idx);
                }}
                className={`h-10 rounded-xl font-extrabold text-sm border-2 transition-all ${
                  isCurrent
                    ? "bg-[#F26522] text-white border-[#C4470E]"
                    : isAnswered
                    ? "bg-emerald-50 text-emerald-700 border-emerald-400"
                    : "bg-slate-50 text-slate-500 border-slate-200 hover:border-orange-300"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={submitExam}
          className="w-full btn-3d-green py-3 text-sm"
        >
          ส่งข้อสอบและดูคะแนนทันที
        </button>
      </aside>
    </div>
  );
}
