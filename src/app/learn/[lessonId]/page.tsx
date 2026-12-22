"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  X,
  Heart,
  Flame,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Star,
  ArrowRight,
  RotateCcw,
  Trophy,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getLessonById, getQuestionsByLessonId, getUnitByLessonId } from "@/data";
import { calculateStars } from "@/lib/scoring";
import { playClick, playCorrect, playLevelUp, playWrong, stopSpeaking } from "@/lib/sound";
import { SkillStat, SkillType } from "@/types";
import ListeningPlayer from "@/components/ListeningPlayer";

const CHOICE_LETTERS = ["A", "B", "C", "D"] as const;

export default function LessonQuizPage() {
  const params = useParams<{ lessonId: string }>();
  const lessonId = params?.lessonId ?? "";
  const { state, completeLesson, loseHeart, refillHearts } = useApp();

  const lesson = useMemo(() => getLessonById(lessonId), [lessonId]);
  const unit = useMemo(() => getUnitByLessonId(lessonId), [lessonId]);
  const questions = useMemo(() => getQuestionsByLessonId(lessonId), [lessonId]);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [sessionMistakes, setSessionMistakes] = useState<{ questionId: string; wrongIndex: number }[]>([]);
  const [skillTallies, setSkillTallies] = useState<Record<SkillType, SkillStat>>({
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  });
  const [finished, setFinished] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  if (!lesson || questions.length === 0) {
    return (
      <div className="fixed inset-0 z-40 bg-[#FFFBF7] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="text-5xl">🔍</div>
        <h1 className="text-xl font-extrabold text-slate-800">ไม่พบด่านที่คุณเลือก</h1>
        <Link href="/" className="btn-3d-orange px-6 py-3 text-sm">
          กลับสู่แผนที่ด่าน
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const progressPct = Math.round(((currentIdx + (checked ? 1 : 0)) / questions.length) * 100);
  const isCorrect = checked && selectedChoice === currentQuestion.correctIndex;

  const handleSelectChoice = (idx: number) => {
    if (checked) return;
    playClick();
    setSelectedChoice(idx);
  };

  const handleCheck = () => {
    if (selectedChoice === null || checked) return;
    stopSpeaking();
    setChecked(true);

    const right = selectedChoice === currentQuestion.correctIndex;
    const skill = currentQuestion.skill;

    setSkillTallies((prev) => ({
      ...prev,
      [skill]: {
        correct: prev[skill].correct + (right ? 1 : 0),
        total: prev[skill].total + 1,
      },
    }));

    if (right) {
      playCorrect();
      setCorrectCount((c) => c + 1);
      setCombo((c) => {
        const next = c + 1;
        setMaxCombo((m) => Math.max(m, next));
        return next;
      });
    } else {
      playWrong();
      setCombo(0);
      loseHeart();
      setSessionMistakes((prev) => [
        ...prev,
        { questionId: currentQuestion.id, wrongIndex: selectedChoice },
      ]);
    }
  };

  const handleNext = () => {
    stopSpeaking();
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedChoice(null);
      setChecked(false);
    } else {
      // จบด่าน -> คำนวณคะแนน, ดาว และ XP
      const scorePercent = Math.round((correctCount / questions.length) * 100);
      const comboBonus = maxCombo >= 3 ? 15 : 0;
      const xp = Math.round((lesson.xpReward * Math.max(40, scorePercent)) / 100) + comboBonus;
      setEarnedXp(xp);
      completeLesson(lesson.id, scorePercent, xp, skillTallies, sessionMistakes);
      playLevelUp();
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedChoice(null);
    setChecked(false);
    setCorrectCount(0);
    setCombo(0);
    setMaxCombo(0);
    setSessionMistakes([]);
    setSkillTallies({
      vocab: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
    });
    setFinished(false);
  };

  // ===== หน้าจอสรุปผลหลังจบด่าน (Victory Summary) =====
  if (finished) {
    const scorePercent = Math.round((correctCount / questions.length) * 100);
    const stars = calculateStars(scorePercent);

    return (
      <div className="fixed inset-0 z-40 bg-[#FFFBF7] overflow-y-auto flex items-center justify-center p-4">
        <div className="w-full max-w-md card-duo p-6 sm:p-8 text-center space-y-6 shadow-xl">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-[#F26522] to-amber-400 text-white flex items-center justify-center shadow-lg shadow-orange-200">
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <div className="text-xs font-extrabold text-[#F26522] uppercase tracking-wider">
              Lesson Complete!
            </div>
            <h1 className="text-2xl font-black text-slate-800 mt-1">{lesson.title}</h1>
            <p className="text-sm text-slate-500 mt-0.5">{lesson.subtitleTh}</p>
          </div>

          {/* ดาวที่ได้ */}
          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-11 h-11 transition-transform ${
                  stars >= s
                    ? "text-amber-400 fill-amber-400 scale-110 drop-shadow"
                    : "text-slate-200 fill-slate-200"
                }`}
              />
            ))}
          </div>

          {/* สถิติ 3 ช่อง */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3">
              <div className="text-xs font-bold text-amber-700">XP ที่ได้</div>
              <div className="text-2xl font-black text-amber-600 mt-0.5">+{earnedXp}</div>
            </div>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-3">
              <div className="text-xs font-bold text-emerald-700">ความแม่นยำ</div>
              <div className="text-2xl font-black text-emerald-600 mt-0.5">{scorePercent}%</div>
            </div>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-200 p-3">
              <div className="text-xs font-bold text-orange-700">Max Combo</div>
              <div className="text-2xl font-black text-[#F26522] mt-0.5">{maxCombo}x</div>
            </div>
          </div>

          {sessionMistakes.length > 0 && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 font-semibold">
              บันทึกข้อที่ตอบผิด {sessionMistakes.length} ข้อ ลงใน{" "}
              <Link href="/mistakes" className="underline font-extrabold">
                คลังข้อผิด (Mistake Vault)
              </Link>{" "}
              ให้แล้ว ไว้มาซ่อมจุดอ่อนรับ +10 XP/ข้อ นะ!
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-2">
            <Link href="/" className="w-full btn-3d-orange py-3.5 text-base">
              กลับสู่แผนที่ด่าน
            </Link>
            <button
              type="button"
              onClick={handleRetry}
              className="w-full btn-3d-white py-3 text-sm flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>เล่นด่านนี้อีกครั้ง</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===== หน้าจอทำข้อสอบแบบโฟกัสเต็มจอ =====
  return (
    <div className="fixed inset-0 z-40 bg-[#FFFBF7] flex flex-col">
      {/* แถบ Progress ด้านบน */}
      <header className="bg-white border-b-2 border-slate-200/80 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            onClick={() => stopSpeaking()}
            className="w-10 h-10 rounded-2xl border-2 border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-500 shrink-0"
            aria-label="ออกจากด่าน"
          >
            <X className="w-5 h-5" />
          </Link>

          {/* Progress Bar */}
          <div className="flex-1 h-4 rounded-full bg-slate-200/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F26522] to-[#FF8A4C] transition-all duration-300"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>

          {/* Combo Pill */}
          {combo >= 2 && (
            <div className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold animate-bounce">
              <Flame className="w-3.5 h-3.5 fill-[#F26522]" />
              <span>{combo}x Combo!</span>
            </div>
          )}

          {/* Hearts */}
          <button
            type="button"
            onClick={() => state.profile.hearts === 0 && refillHearts()}
            title={state.profile.hearts === 0 ? "คลิกเพื่อเติมหัวใจฟรี!" : "หัวใจคงเหลือ"}
            className="flex items-center gap-1 font-extrabold text-rose-500 shrink-0"
          >
            <Heart className="w-5 h-5 fill-rose-500" />
            <span>{state.profile.hearts}</span>
          </button>
        </div>
      </header>

      {/* เนื้อหาข้อสอบ */}
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-5 pb-36">
          {/* แท็กบอก Unit + TOEIC Part + ข้อที่ */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold">
                TOEIC Part {currentQuestion.toeicPart}
              </span>
              {unit && (
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
                  {unit.level} • {lesson.title}
                </span>
              )}
            </div>
            <span className="text-xs font-extrabold text-slate-400">
              ข้อ {currentIdx + 1} / {questions.length}
            </span>
          </div>

          {/* ถ้ามีเสียง (Listening) */}
          {currentQuestion.audioScript && (
            <ListeningPlayer
              script={currentQuestion.audioScript}
              defaultAccent={currentQuestion.audioAccent || "en-US"}
              canShowTranscript={checked}
              autoResetKey={currentQuestion.id}
            />
          )}

          {/* ถ้ามีบทความ/อีเมล (Reading Passage) */}
          {currentQuestion.passage && (
            <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                <span className="ml-1">Reading Passage / Memo</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
                {currentQuestion.passage}
              </p>
            </div>
          )}

          {/* คำถาม */}
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-snug">
            {currentQuestion.prompt}
          </h2>

          {/* ตัวเลือก 4 ข้อแบบ 3D */}
          <div className="grid grid-cols-1 gap-3">
            {currentQuestion.choices.map((choice, idx) => {
              const isSelected = selectedChoice === idx;
              const isCorrectChoice = idx === currentQuestion.correctIndex;

              let btnStyle = "btn-3d-white text-left";
              if (checked) {
                if (isCorrectChoice) {
                  btnStyle =
                    "bg-emerald-50 text-emerald-900 font-bold rounded-2xl border-2 border-emerald-500 border-b-4 text-left";
                } else if (isSelected && !isCorrectChoice) {
                  btnStyle =
                    "bg-rose-50 text-rose-900 font-bold rounded-2xl border-2 border-rose-500 border-b-4 text-left";
                } else {
                  btnStyle =
                    "bg-white/60 text-slate-400 font-bold rounded-2xl border-2 border-slate-200 text-left opacity-75";
                }
              } else if (isSelected) {
                btnStyle =
                  "bg-orange-50 text-[#C4470E] font-bold rounded-2xl border-2 border-[#F26522] border-b-4 text-left shadow-sm";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => handleSelectChoice(idx)}
                  className={`${btnStyle} px-4 py-3.5 flex items-center gap-3.5 transition-all`}
                >
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 border-2 ${
                      checked && isCorrectChoice
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : checked && isSelected
                        ? "bg-rose-500 text-white border-rose-500"
                        : isSelected
                        ? "bg-[#F26522] text-white border-[#F26522]"
                        : "bg-slate-50 text-slate-500 border-slate-200"
                    }`}
                  >
                    {CHOICE_LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base leading-snug">{choice}</span>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* แถบด้านล่าง: ปุ่มตรวจคำตอบ หรือ แบนเนอร์เฉลยทันที */}
      <footer
        className={`fixed bottom-0 inset-x-0 z-50 border-t-2 px-4 py-4 transition-colors ${
          !checked
            ? "bg-white border-slate-200"
            : isCorrect
            ? "bg-emerald-50 border-emerald-300"
            : "bg-rose-50 border-rose-300"
        }`}
      >
        <div className="max-w-2xl mx-auto">
          {!checked ? (
            <div className="flex items-center justify-between gap-4">
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-slate-400">
                <Sparkles className="w-4 h-4 text-[#F26522]" />
                <span>เลือกคำตอบที่ถูกต้องที่สุดแล้วกดตรวจ</span>
              </div>
              <button
                type="button"
                disabled={selectedChoice === null}
                onClick={handleCheck}
                className={`w-full sm:w-auto sm:min-w-[180px] py-3.5 px-8 text-base ${
                  selectedChoice === null
                    ? "bg-slate-200 text-slate-400 font-bold rounded-2xl cursor-not-allowed"
                    : "btn-3d-orange"
                }`}
              >
                ตรวจคำตอบ
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div
                    className={`flex items-center gap-2 font-black text-base ${
                      isCorrect ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-6 h-6" />
                        <span>เยี่ยมมาก! ตอบถูกต้อง {combo >= 2 ? `(🔥 ${combo}x Combo!)` : ""}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6" />
                        <span>
                          ยังไม่ถูกนะ — คำตอบคือข้อ {CHOICE_LETTERS[currentQuestion.correctIndex]}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {currentQuestion.explanationTh}
                  </p>
                  <div className="inline-flex items-start gap-1.5 rounded-xl bg-white/80 border border-amber-200 px-3 py-1.5 text-xs text-amber-900">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="font-extrabold">ทริค TOEIC:</strong> {currentQuestion.tipTh}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className={`w-full sm:w-auto sm:min-w-[160px] py-3.5 px-6 text-base flex items-center justify-center gap-2 shrink-0 ${
                    isCorrect ? "btn-3d-green" : "btn-3d-orange"
                  }`}
                >
                  <span>{currentIdx + 1 < questions.length ? "ข้อถัดไป" : "ดูผลสรุป"}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
