"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Target,
  Flame,
  ArrowRight,
  SkipForward,
  CheckCircle2,
  XCircle,
  Sparkles,
  Headphones,
  BookOpen,
  FileText,
  Languages,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { PLACEMENT_QUESTIONS } from "@/data";
import {
  calculateDaysUntilExam,
  calculatePlacementToeic,
  calculateRecommendedDailyGoal,
  getWeakestSkill,
} from "@/lib/scoring";
import { playClick, playLevelUp, stopSpeaking } from "@/lib/sound";
import ListeningPlayer from "@/components/ListeningPlayer";
import ScoreGaugeRadar from "@/components/ScoreGaugeRadar";
import type { PlacementResult, SkillStat, SkillType } from "@/types";

const TARGET_PRESETS = [450, 500, 550, 600, 700];
const DAILY_GOAL_OPTIONS = [10, 15, 20, 30];

const SKILL_BADGE: Record<SkillType, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  listening: { label: "การฟัง (Listening)", icon: Headphones },
  reading: { label: "การอ่าน (Reading)", icon: BookOpen },
  grammar: { label: "ไวยากรณ์ (Grammar)", icon: FileText },
  vocab: { label: "คำศัพท์ (Vocab)", icon: Languages },
};

function addDaysISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * หน้า Onboarding 3 ขั้นตอน (สไตล์ Migii × KMITL Orange):
 * 1) เลือกวันสอบ (D-xx) + เป้าคะแนน Exit Exam + ความเข้มข้นรายวัน (Daily Goal)
 * 2) มินิเทสวัดระดับ 10 ข้อ (ครบ 4 ทักษะ หาจุดอ่อนทันที)
 * 3) หน้าผลลัพธ์วงแหวน Gauge + Radar Chart + แถบผลรายข้อ 1–10
 */
export default function OnboardingPage() {
  const router = useRouter();
  const { state, hydrated, updateStudyPlan, completePlacementTest, skipOnboarding } = useApp();

  // หากตั้งวันสอบและทำมินิเทสครบแล้ว ไม่ให้กลับมาแก้ไขแผนการสอบซ้ำ
  useEffect(() => {
    if (
      hydrated &&
      state.profile.onboardingCompleted &&
      state.profile.examDate &&
      state.placementResult
    ) {
      router.replace("/");
    }
  }, [
    hydrated,
    state.profile.onboardingCompleted,
    state.profile.examDate,
    state.placementResult,
    router,
  ]);

  const [step, setStep] = useState<"plan" | "test" | "result">("plan");
  const [examDate, setExamDate] = useState<string>(
    state.profile.examDate || addDaysISO(60)
  );
  const [targetScore, setTargetScore] = useState<number>(
    state.profile.targetScore || 500
  );
  const [customDailyGoal, setCustomDailyGoal] = useState<number | null>(null);

  // State สำหรับมินิเทส 10 ข้อ
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [inspectIdx, setInspectIdx] = useState<number | null>(null);

  const daysLeft = useMemo(() => calculateDaysUntilExam(examDate), [examDate]);
  const recommendedPlan = useMemo(
    () => calculateRecommendedDailyGoal(350, targetScore, daysLeft),
    [targetScore, daysLeft]
  );
  const effectiveDailyGoal = customDailyGoal ?? recommendedPlan.questionsPerDay;

  const handleSkipToHome = () => {
    stopSpeaking();
    updateStudyPlan({
      examDate,
      targetScore,
      dailyGoalQuestions: effectiveDailyGoal,
    });
    skipOnboarding();
    router.push("/");
  };

  const handleStartTest = () => {
    playClick();
    updateStudyPlan({
      examDate,
      targetScore,
      dailyGoalQuestions: effectiveDailyGoal,
    });
    setCurrentIdx(0);
    setAnswers({});
    setStep("test");
  };

  const currentQuestion = PLACEMENT_QUESTIONS[currentIdx];
  const selectedChoice = currentQuestion ? answers[currentQuestion.id] : undefined;

  const handleSelectChoice = (choiceIndex: number) => {
    if (!currentQuestion) return;
    playClick();
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: choiceIndex }));
  };

  const handleNextOrFinish = () => {
    stopSpeaking();
    if (currentIdx < PLACEMENT_QUESTIONS.length - 1) {
      setCurrentIdx((i) => i + 1);
      return;
    }

    // ประมวลผลมินิเทส 10 ข้อ
    const skillStats: Record<SkillType, SkillStat> = {
      vocab: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
    };
    const questionResults: boolean[] = [];
    const newMistakes: { questionId: string; wrongIndex: number }[] = [];
    let score = 0;

    for (const q of PLACEMENT_QUESTIONS) {
      const chosen = answers[q.id];
      const isCorrect = chosen === q.correctIndex;
      questionResults.push(isCorrect);
      skillStats[q.skill].total += 1;
      if (isCorrect) {
        score += 1;
        skillStats[q.skill].correct += 1;
      } else {
        newMistakes.push({ questionId: q.id, wrongIndex: chosen ?? 0 });
      }
    }

    const estimatedToeic = calculatePlacementToeic(score, PLACEMENT_QUESTIONS.length);
    const placementResult: PlacementResult = {
      score,
      total: PLACEMENT_QUESTIONS.length,
      estimatedToeic,
      questionResults,
      skillStats,
      completedAt: new Date().toISOString(),
    };

    // ปรับความเข้มข้นแนะนำใหม่อัตโนมัติตามคะแนนวัดระดับจริง (ถ้าผู้ใช้ยังไม่ได้เลือกเอง)
    const updatedGoal =
      customDailyGoal ??
      calculateRecommendedDailyGoal(estimatedToeic, targetScore, daysLeft).questionsPerDay;

    updateStudyPlan({
      examDate,
      targetScore,
      dailyGoalQuestions: updatedGoal,
    });
    completePlacementTest(placementResult, newMistakes);
    setResult(placementResult);
    playLevelUp();
    setStep("result");
  };

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-gradient-to-b from-[#FFF3EC] via-[#FFFBF7] to-white px-4 py-6 sm:py-10">
      <div className="max-w-2xl mx-auto">
        {/* แถบบนสุด + ปุ่มข้ามไปหน้าหลัก */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white border border-orange-200 text-xs font-extrabold text-[#F26522] shadow-sm">
              KMITL TOEIC Quest
            </span>
            {step === "test" && (
              <span className="text-xs font-bold text-slate-500">
                มินิเทสวัดระดับ {currentIdx + 1}/{PLACEMENT_QUESTIONS.length}
              </span>
            )}
          </div>

          {step !== "result" && (
            <button
              type="button"
              onClick={handleSkipToHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
            >
              <span>ข้ามไปหน้าหลัก</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* ================= STEP 1: ตั้งวันสอบ + เป้าคะแนน + ความเข้มข้น ================= */}
        {step === "plan" && (
          <div className="card-duo p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#F26522] text-xs font-extrabold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>วางแผนพิชิต Exit Exam KMITL (เริ่มที่ A2)</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                ตั้งวันสอบและเป้าหมายของคุณ
              </h1>
              <p className="text-sm text-slate-500">
                ระบบจะคำนวณความเข้มข้นในการฝึกต่อวัน และจัดมินิเทส 10 ข้อเพื่อหาจุดอ่อนให้ทันที
              </p>
            </div>

            {/* เลือกวันสอบ */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#F26522]" />
                  <span>วันที่จะสอบ TOEIC Exit Exam</span>
                </label>
                {daysLeft !== null && (
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-[#D85315] text-xs font-black">
                    📅 D-{daysLeft}
                  </span>
                )}
              </div>

              <input
                type="date"
                value={examDate}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] focus:outline-none font-bold text-slate-800 bg-slate-50/50"
              />

              <div className="flex flex-wrap gap-2">
                {[
                  { label: "อีก 30 วัน", days: 30 },
                  { label: "อีก 60 วัน", days: 60 },
                  { label: "อีก 90 วัน", days: 90 },
                ].map((preset) => (
                  <button
                    key={preset.days}
                    type="button"
                    onClick={() => {
                      playClick();
                      setExamDate(addDaysISO(preset.days));
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-orange-50 hover:text-[#F26522] text-xs font-bold text-slate-600 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* เลือกเป้าคะแนน */}
            <div className="space-y-2.5">
              <label className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                <Target className="w-4 h-4 text-[#F26522]" />
                <span>คะแนน TOEIC ที่ต้องการ</span>
              </label>
              <div className="grid grid-cols-5 gap-2">
                {TARGET_PRESETS.map((score) => {
                  const active = targetScore === score;
                  return (
                    <button
                      key={score}
                      type="button"
                      onClick={() => {
                        playClick();
                        setTargetScore(score);
                      }}
                      className={`py-3 rounded-2xl font-black text-sm border-2 transition-all ${
                        active
                          ? "bg-[#F26522] text-white border-[#C4470E] shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
                      }`}
                    >
                      {score}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ความเข้มข้นรายวัน (Daily Goal) */}
            <div className="rounded-2xl bg-orange-50/80 border border-orange-200/80 p-4 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-800">
                  <Flame className="w-4 h-4 text-[#F26522] fill-[#F26522]" />
                  <span>ความเข้มข้นที่แนะนำ: {recommendedPlan.intensityLabelTh}</span>
                </div>
                <span className="text-xs font-extrabold text-[#D85315] bg-white px-2.5 py-1 rounded-full border border-orange-200">
                  {effectiveDailyGoal} ข้อ/วัน (~{Math.ceil(effectiveDailyGoal * 0.6)} นาที)
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {DAILY_GOAL_OPTIONS.map((qCount) => {
                  const active = effectiveDailyGoal === qCount;
                  return (
                    <button
                      key={qCount}
                      type="button"
                      onClick={() => {
                        playClick();
                        setCustomDailyGoal(qCount);
                      }}
                      className={`py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        active
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-orange-200/80 hover:border-[#F26522]"
                      }`}
                    >
                      {qCount} ข้อ/วัน
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ปุ่มเริ่มมินิเทส */}
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={handleStartTest}
                className="w-full py-4 btn-3d-orange text-base flex items-center justify-center gap-2"
              >
                <span>เริ่มมินิเทสวัดระดับ (10 ข้อ · ~4 นาที)</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleSkipToHome}
                className="w-full py-3 btn-3d-white text-sm"
              >
                บันทึกแผนนี้แล้วเข้าหน้าหลักเลย
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: มินิเทสวัดระดับ 10 ข้อ ================= */}
        {step === "test" && currentQuestion && (
          <div className="card-duo p-6 sm:p-8 space-y-5">
            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF8A4C] to-[#F26522] rounded-full transition-all duration-300"
                style={{
                  width: `${((currentIdx + 1) / PLACEMENT_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            {/* Badge ทักษะ + Part */}
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-[#F26522]">
                {React.createElement(SKILL_BADGE[currentQuestion.skill].icon, {
                  className: "w-3.5 h-3.5",
                })}
                <span>{SKILL_BADGE[currentQuestion.skill].label}</span>
              </span>
              <span className="text-slate-400">TOEIC Part {currentQuestion.toeicPart}</span>
            </div>

            {/* Audio Player (ถ้าเป็นพาร์ทฟัง) */}
            {currentQuestion.audioScript && (
              <ListeningPlayer
                script={currentQuestion.audioScript}
                defaultAccent={currentQuestion.audioAccent}
                canShowTranscript={false}
              />
            )}

            {/* บทความ Reading (ถ้ามี) */}
            {currentQuestion.passage && (
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {currentQuestion.passage}
              </div>
            )}

            {/* คำถาม */}
            <h2 className="text-lg font-extrabold text-slate-900 leading-snug">
              {currentIdx + 1}. {currentQuestion.prompt}
            </h2>

            {/* ตัวเลือก 4 ข้อ */}
            <div className="space-y-2.5">
              {currentQuestion.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                const letter = ["A", "B", "C", "D"][idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectChoice(idx)}
                    className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm flex items-center gap-3 transition-all ${
                      isSelected
                        ? "border-[#F26522] bg-orange-50 text-slate-900 shadow-sm"
                        : "border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50/30"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                        isSelected
                          ? "bg-[#F26522] text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {letter}
                    </span>
                    <span>{choice}</span>
                  </button>
                );
              })}
            </div>

            {/* ปุ่มข้อถัดไป / ส่งคำตอบ */}
            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  stopSpeaking();
                  setCurrentIdx((i) => Math.max(0, i - 1));
                }}
                className="px-4 py-3 rounded-2xl border-2 border-slate-200 text-sm font-bold text-slate-500 disabled:opacity-40"
              >
                ย้อนกลับ
              </button>

              <button
                type="button"
                disabled={selectedChoice === undefined}
                onClick={handleNextOrFinish}
                className="flex-1 py-3.5 btn-3d-orange text-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>
                  {currentIdx === PLACEMENT_QUESTIONS.length - 1
                    ? "วิเคราะห์ผลคะแนนของฉัน"
                    : "ข้อถัดไป"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: หน้าผลลัพธ์แบบรูปที่ 2 ================= */}
        {step === "result" && result && (
          <div className="card-duo p-6 sm:p-8 space-y-6">
            {/* วงแหวนคะแนน 10->990 ล้อม Radar Chart 4 ทักษะ */}
            <ScoreGaugeRadar
              currentScore={result.estimatedToeic}
              targetScore={targetScore}
              skillStats={result.skillStats}
            />

            {/* สรุปทักษะที่ควรเน้น + แผนรายวัน */}
            {(() => {
              const weakest = getWeakestSkill(result.skillStats);
              const nextPlan = calculateRecommendedDailyGoal(
                result.estimatedToeic,
                targetScore,
                daysLeft
              );
              return (
                <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 grid sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-slate-400 font-bold">ด้านที่ควรเร่งพัฒนา</div>
                    <div className="text-sm font-black text-rose-600 mt-0.5">
                      {weakest.labelTh} ({weakest.accuracy}%)
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 font-bold">แผนความเข้มข้นสำหรับ D-{daysLeft ?? 60}</div>
                    <div className="text-sm font-black text-[#F26522] mt-0.5">
                      วันละ {customDailyGoal ?? nextPlan.questionsPerDay} ข้อ · {nextPlan.intensityLabelTh}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* แถบผลรายข้อ 1–10 (วงกลมเขียว=ถูก / แดง=ผิด คลิกดูเฉลยได้) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
                <span>
                  ผลคะแนนรายข้อ:{" "}
                  <span className="text-[#F26522]">
                    {result.score}/{result.total}
                  </span>
                </span>
                <span className="text-slate-400 font-semibold">คลิกเลขข้อเพื่อดูเฉลย</span>
              </div>

              <div className="grid grid-cols-5 gap-3 justify-items-center">
                {result.questionResults.map((isCorrect, i) => {
                  const isInspecting = inspectIdx === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setInspectIdx(isInspecting ? null : i)}
                      className={`w-11 h-11 rounded-full font-black text-sm border-2 flex items-center justify-center transition-all ${
                        isCorrect
                          ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                          : "border-rose-400 bg-rose-50 text-rose-600"
                      } ${isInspecting ? "ring-4 ring-orange-200 scale-110" : "hover:scale-105"}`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>

              {/* กล่องเฉลยเมื่อคลิกเลขข้อ */}
              {inspectIdx !== null && PLACEMENT_QUESTIONS[inspectIdx] && (
                <div className="mt-3 p-4 rounded-2xl bg-orange-50/70 border border-orange-200 text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-extrabold text-slate-800">
                    {result.questionResults[inspectIdx] ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-500" />
                    )}
                    <span>
                      ข้อ {inspectIdx + 1}: {PLACEMENT_QUESTIONS[inspectIdx].prompt}
                    </span>
                  </div>
                  <p className="font-bold text-emerald-700">
                    คำตอบที่ถูก:{" "}
                    {
                      PLACEMENT_QUESTIONS[inspectIdx].choices[
                        PLACEMENT_QUESTIONS[inspectIdx].correctIndex
                      ]
                    }
                  </p>
                  <p className="text-slate-600">
                    {PLACEMENT_QUESTIONS[inspectIdx].explanationTh}
                  </p>
                  <p className="text-[#D85315] font-bold">
                    💡 ทริค: {PLACEMENT_QUESTIONS[inspectIdx].tipTh}
                  </p>
                </div>
              )}
            </div>

            {/* ปุ่มไปหน้าหลัก */}
            <button
              type="button"
              onClick={() => {
                playClick();
                router.push("/");
              }}
              className="w-full py-4 btn-3d-orange text-base"
            >
              ไปหน้าหลัก
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
