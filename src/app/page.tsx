"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  ChevronRight,
  Flame,
  CheckCircle2,
  Headphones,
  BookOpen,
  FileText,
  Languages,
  ClipboardList,
  GraduationCap,
  RotateCcw,
  Bookmark,
  History,
  BarChart3,
  Star,
  Sparkles,
  Target,
  Clock,
  Mic,
  PenLine,
  Trophy,
  Pencil,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UNITS, FLASHCARDS } from "@/data";
import {
  calculateDaysUntilExam,
  calculateEstimatedToeic,
  calculateRecommendedDailyGoal,
  getEstimatedScoreRange,
  getWeakestSkill,
} from "@/lib/scoring";
import type { SkillType } from "@/types";

const TRAINING_SKILLS: {
  key: SkillType;
  labelTh: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: "listening", labelTh: "การฟัง", icon: Headphones },
  { key: "reading", labelTh: "การอ่าน", icon: BookOpen },
  { key: "grammar", labelTh: "ไวยากรณ์", icon: FileText },
  { key: "vocab", labelTh: "คำศัพท์", icon: Languages },
  { key: "speaking", labelTh: "การพูด", icon: Mic },
  { key: "writing", labelTh: "การเขียน", icon: PenLine },
];

const TARGET_PRESETS = [450, 500, 550, 600, 700];

/**
 * หน้าหลักสไตล์ Migii × KMITL Orange (Blueprint v2)
 * - ด้านบน: ป้าย D-xx นับถอยหลังวันสอบ + แถบความเข้มข้นรายวัน
 * - ฝั่งซ้าย: คะแนนประมาณการ, Streak, Daily Goal, เรียนตามเส้นทาง (4 Units), ประวัติ, สมุดบันทึก
 * - ฝั่งขวา: การฝึกอบรม 4 ทักษะ, การ์ดเตรียมสอบ (ข้อสอบ / ทฤษฎี / ข้อที่ตอบผิด / วัดระดับใหม่), และ Leaderboard
 */
export default function HomePage() {
  const router = useRouter();
  const { state, hydrated, openAuthModal, updateStudyPlan } = useApp();
  const [selectedUnitId, setSelectedUnitId] = useState<number>(1);
  const [showPlanModal, setShowPlanModal] = useState<boolean>(false);
  const [draftExamDate, setDraftExamDate] = useState<string>("");
  const [draftTargetScore, setDraftTargetScore] = useState<number>(500);

  const openPlanModal = () => {
    setDraftExamDate(state.profile.examDate || "");
    setDraftTargetScore(state.profile.targetScore || 500);
    setShowPlanModal(true);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudyPlan({
      examDate: draftExamDate || undefined,
      targetScore: draftTargetScore,
    });
    setShowPlanModal(false);
  };

  // พาผู้ใช้ใหม่เข้าหน้า Onboarding (ตั้งวันสอบ + มินิเทส 10 ข้อ — มีปุ่มข้ามได้)
  useEffect(() => {
    if (hydrated && !state.profile.onboardingCompleted) {
      router.replace("/onboarding");
    }
  }, [hydrated, state.profile.onboardingCompleted, router]);

  const completedCount = Object.keys(state.completedLessons).length;
  const totalLessons = UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
  const unresolvedMistakes = state.mistakes.filter((m) => !m.resolved).length;

  const estimatedToeic = useMemo(() => {
    const base = calculateEstimatedToeic(
      state.skillStats,
      completedCount,
      state.mockAttempts
    );
    // หากเพิ่งทำ Placement Test และยังไม่ได้เรียนด่านอื่น ให้ใช้คะแนนวัดระดับเป็นตัวตั้งต้น
    if (
      completedCount === 0 &&
      state.mockAttempts.length === 0 &&
      state.placementResult
    ) {
      return state.placementResult.estimatedToeic;
    }
    return base;
  }, [state.skillStats, completedCount, state.mockAttempts, state.placementResult]);

  const scoreRange = getEstimatedScoreRange(estimatedToeic);
  const daysLeft = calculateDaysUntilExam(state.profile.examDate);
  const intensity = calculateRecommendedDailyGoal(
    estimatedToeic,
    state.profile.targetScore,
    daysLeft
  );
  const weakestSkill = getWeakestSkill(state.skillStats);

  const activeUnit =
    UNITS.find((u) => u.id === selectedUnitId) ?? UNITS[0];
  const unitDoneCount = activeUnit.lessons.filter(
    (l) => Boolean(state.completedLessons[l.id])
  ).length;

  // หาด่านถัดไปที่ยังไม่จบใน Unit ที่เลือก
  const nextLessonInUnit =
    activeUnit.lessons.find((l) => !state.completedLessons[l.id]) ??
    activeUnit.lessons[0];

  // สรุปประวัติล่าสุด (Mock / Placement / Lesson)
  const latestActivity = useMemo(() => {
    const entries: { title: string; subtitle: string; date: string; href: string }[] = [];
    if (state.placementResult) {
      entries.push({
        title: `มินิเทสวัดระดับ (${state.placementResult.score}/${state.placementResult.total})`,
        subtitle: `ประมาณการ ${state.placementResult.estimatedToeic} คะแนน`,
        date: state.placementResult.completedAt,
        href: "/dashboard",
      });
    }
    if (state.mockAttempts[0]) {
      const m = state.mockAttempts[0];
      entries.push({
        title: `Mini-Mock Exam (${m.score}/${m.totalQuestions})`,
        subtitle: `ประมาณการ ${m.estimatedToeic} คะแนน`,
        date: m.createdAt,
        href: "/mock",
      });
    }
    const latestLesson = Object.values(state.completedLessons).sort(
      (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    )[0];
    if (latestLesson) {
      entries.push({
        title: `เรียนจบด่าน ${latestLesson.lessonId.toUpperCase()}`,
        subtitle: `คะแนนสูงสุด ${latestLesson.bestScore}% (${latestLesson.stars} ดาว)`,
        date: latestLesson.completedAt,
        href: `/learn/${latestLesson.lessonId}`,
      });
    }
    return entries.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )[0];
  }, [state.placementResult, state.mockAttempts, state.completedLessons]);

  const dailyGoalPct = Math.min(
    100,
    Math.round(
      (state.profile.dailyQuestionsDone /
        Math.max(1, state.profile.dailyGoalQuestions)) *
        100
    )
  );

  const scoreProgressPct = Math.min(100, Math.round((estimatedToeic / 990) * 100));
  const targetMarkerPct = Math.min(
    96,
    Math.max(10, Math.round((state.profile.targetScore / 990) * 100))
  );

  // แสดงหน้าโหลดสั้นๆ ระหว่างตรวจว่าต้องไป Onboarding หรือไม่
  if (hydrated && !state.profile.onboardingCompleted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-sm font-bold text-slate-400">
          กำลังเตรียมแผนการเรียน TOEIC ของคุณ...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF3EC] via-[#FFFBF7] to-[#FFFBF7] pb-24 lg:pb-12">
      <div className="max-w-5xl mx-auto px-4 pt-5 space-y-5">
        {/* ===== TOP COUNTDOWN BAR (D-59) ===== */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={openPlanModal}
              title="แก้ไขวันสอบ / เป้าคะแนน"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-orange-200/80 hover:border-[#F26522] shadow-sm transition-colors"
            >
              <Calendar className="w-4 h-4 text-[#F26522]" />
              <span className="text-xs font-black text-slate-800">
                {daysLeft !== null ? `D-${daysLeft}` : "ยังไม่ได้ตั้งวันสอบ"}
              </span>
              <Pencil className="w-3 h-3 text-slate-400" />
            </button>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-slate-200/80 text-xs font-bold text-slate-600">
              <Sparkles className="w-3.5 h-3.5 text-[#F26522]" />
              <span>ความเข้มข้น: {intensity.intensityLabelTh}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openPlanModal}
              className="text-xs font-extrabold text-slate-500 hover:text-[#F26522] inline-flex items-center gap-1 transition-colors"
            >
              <Pencil className="w-3 h-3" />
              <span>แก้ไขวันสอบ / เป้าคะแนน</span>
            </button>

            {(!state.profile.examDate || !state.placementResult) && (
              <Link
                href="/onboarding"
                className="text-xs font-extrabold text-[#D85315] hover:underline inline-flex items-center gap-1"
              >
                <Target className="w-3.5 h-3.5" />
                <span>
                  {!state.profile.examDate
                    ? "ตั้งวันสอบ & วัดระดับ"
                    : "ทำมินิเทสวัดระดับ"}
                </span>
              </Link>
            )}
          </div>
        </div>

        {/* ===== MAIN 2-COLUMN BENTO GRID (สไตล์รูปที่ 1) ===== */}
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* ---------------- ฝั่งซ้าย (7 คอลัมน์) ---------------- */}
          <div className="lg:col-span-7 space-y-4">
            {/* แถวบน: คะแนนประมาณการ + Streak + Daily Goal */}
            <div className="grid sm:grid-cols-12 gap-3">
              {/* การ์ดคะแนนประมาณการ */}
              <Link
                href="/dashboard"
                className="sm:col-span-7 card-duo p-4 hover:border-orange-300 transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-[#F26522]" />
                    <span>คะแนนประมาณการ</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>

                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-slate-900 tracking-tight">
                    {scoreRange.min} – {scoreRange.max}
                  </span>
                  <span className="text-sm font-bold text-slate-400">
                    / {state.profile.targetScore}
                  </span>
                </div>

                {/* Progress bar พร้อมขีดเป้าหมาย */}
                <div className="relative mt-3 h-2.5 bg-slate-100 rounded-full overflow-visible">
                  <div
                    className="h-full bg-gradient-to-r from-[#FF9B62] to-[#F26522] rounded-full transition-all"
                    style={{ width: `${scoreProgressPct}%` }}
                  />
                  <div
                    className="absolute -top-1 w-0.5 h-4 bg-slate-800 rounded-full"
                    style={{ left: `${targetMarkerPct}%` }}
                    title={`เป้าหมาย ${state.profile.targetScore}`}
                  />
                </div>
              </Link>

              {/* การ์ด Streak + Daily Goal */}
              <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3">
                <div className="card-duo px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 text-[#F26522] flex items-center justify-center">
                      <Flame className="w-5 h-5 fill-[#F26522]" />
                    </div>
                    <div>
                      <div className="text-base font-black text-slate-900 leading-none">
                        {state.profile.streakDays} วัน
                      </div>
                      <div className="text-[11px] font-bold text-slate-400 mt-0.5">
                        Streak ต่อเนื่อง
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-duo px-4 py-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm font-black text-slate-900">
                        {state.profile.dailyQuestionsDone}/{state.profile.dailyGoalQuestions} คำถาม
                      </span>
                    </div>
                    <span className="text-[10px] font-extrabold text-[#F26522]">
                      {dailyGoalPct}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${dailyGoalPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* ===== การ์ด "เรียนตามเส้นทาง" (Checklist 4 ด่าน + เลือก Unit 1–4) ===== */}
            <div className="card-duo p-5 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-slate-800">
                    เรียนตามเส้นทาง
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-orange-50 text-[#F26522] text-[11px] font-extrabold">
                    {activeUnit.level}: {activeUnit.title}
                  </span>
                </div>
                <span className="text-xs font-black text-slate-500">
                  {unitDoneCount} / {activeUnit.lessons.length}
                </span>
              </div>

              {/* แถบสลับ Unit 1 - Unit 4 */}
              <div className="grid grid-cols-4 gap-1.5">
                {UNITS.map((unit) => {
                  const active = unit.id === selectedUnitId;
                  const doneInUnit = unit.lessons.filter(
                    (l) => Boolean(state.completedLessons[l.id])
                  ).length;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => setSelectedUnitId(unit.id)}
                      className={`py-2 px-2 rounded-xl text-center transition-all border ${
                        active
                          ? "bg-[#FFF3EC] border-[#F26522] text-[#D85315]"
                          : "bg-slate-50 border-slate-200/80 text-slate-500 hover:bg-slate-100"
                      }`}
                    >
                      <div className="text-[11px] font-black leading-none">
                        U{unit.id} · {unit.level}
                      </div>
                      <div className="text-[10px] font-bold opacity-75 mt-1">
                        {doneInUnit}/{unit.lessons.length}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* รายการด่าน 4 ขั้นแบบรูปที่ 1 */}
              <div className="divide-y divide-slate-100">
                {activeUnit.lessons.map((lesson) => {
                  const progress = state.completedLessons[lesson.id];
                  const isDone = Boolean(progress);
                  return (
                    <Link
                      key={lesson.id}
                      href={`/learn/${lesson.id}`}
                      className="py-3.5 flex items-center justify-between gap-3 hover:bg-orange-50/40 -mx-2 px-2 rounded-2xl transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {isDone ? (
                          <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-slate-100 border-2 border-slate-200 group-hover:border-[#F26522] shrink-0 transition-colors" />
                        )}

                        <div className="min-w-0">
                          <div className="text-sm font-extrabold text-slate-800 truncate group-hover:text-[#F26522] transition-colors">
                            {lesson.title}
                          </div>
                          <div className="text-xs text-slate-400 truncate">
                            {lesson.subtitleTh}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0 text-xs font-bold text-slate-400">
                        {isDone && progress.stars > 0 ? (
                          <span className="inline-flex items-center gap-0.5 text-amber-500">
                            {Array.from({ length: progress.stars }).map((_, s) => (
                              <Star key={s} className="w-3.5 h-3.5 fill-amber-400" />
                            ))}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            <span>5 ข้อ · 4&apos;</span>
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#F26522]" />
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* ปุ่มใหญ่เริ่มเรียน */}
              <Link
                href={`/learn/${nextLessonInUnit.id}`}
                className="w-full py-3.5 btn-3d-orange text-sm flex items-center justify-center gap-2"
              >
                <span>เริ่มเรียน · ~4 นาที ({nextLessonInUnit.title})</span>
              </Link>
            </div>

            {/* ===== การ์ด "ประวัติ" ===== */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-black text-slate-600 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-[#F26522]" />
                  <span>ประวัติล่าสุด</span>
                </h2>
                <Link
                  href="/dashboard"
                  className="text-xs font-bold text-slate-400 hover:text-[#F26522] inline-flex items-center"
                >
                  <span>ดูสถิติทั้งหมด</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="card-duo p-4">
                {latestActivity ? (
                  <Link
                    href={latestActivity.href}
                    className="flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <div className="text-sm font-extrabold text-slate-800 group-hover:text-[#F26522]">
                        {latestActivity.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {latestActivity.subtitle}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#F26522]" />
                  </Link>
                ) : (
                  <p className="text-center text-xs font-bold text-slate-400 py-2">
                    ยังไม่มีข้อมูล — ลองเริ่มด่านแรกหรือทำมินิเทสเลย!
                  </p>
                )}
              </div>
            </div>

            {/* ===== การ์ด "สมุดบันทึก" (3 ช่องเหมือนรูปที่ 1) ===== */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-black text-slate-600 flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4 text-[#F26522]" />
                  <span>สมุดบันทึก & คลังศัพท์</span>
                </h2>
                <Link
                  href="/flashcards"
                  className="text-xs font-bold text-slate-400 hover:text-[#F26522] inline-flex items-center"
                >
                  <span>เปิด Flashcards</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="card-duo p-4 grid grid-cols-3 gap-3 text-center">
                <Link
                  href="/flashcards"
                  className="p-2 rounded-2xl hover:bg-orange-50/60 transition-colors"
                >
                  <div className="w-11 h-11 mx-auto rounded-full bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center">
                    กข
                  </div>
                  <div className="text-sm font-black text-slate-800 mt-1.5">
                    {state.knownFlashcards.length}/{FLASHCARDS.length}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">ศัพท์ที่จำได้</div>
                </Link>

                <Link
                  href="/dashboard"
                  className="p-2 rounded-2xl hover:bg-orange-50/60 transition-colors"
                >
                  <div className="w-11 h-11 mx-auto rounded-full bg-slate-100 text-slate-700 font-black text-sm flex items-center justify-center">
                    ≡
                  </div>
                  <div className="text-sm font-black text-slate-800 mt-1.5">
                    {completedCount}/{totalLessons}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">ด่านที่จบ</div>
                </Link>

                <Link
                  href="/mistakes"
                  className="p-2 rounded-2xl hover:bg-orange-50/60 transition-colors"
                >
                  <div className="w-11 h-11 mx-auto rounded-full bg-slate-100 text-slate-700 font-black text-sm flex items-center justify-center">
                    ?
                  </div>
                  <div className="text-sm font-black text-rose-600 mt-1.5">
                    {unresolvedMistakes}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">ข้อที่ตอบผิด</div>
                </Link>
              </div>
            </div>
          </div>

          {/* ---------------- ฝั่งขวา (5 คอลัมน์) ---------------- */}
          <div className="lg:col-span-5 space-y-5">
            {/* ===== การฝึกอบรม (6 ปุ่มทักษะตรงสู่หน้าเลือกบทเรียน) ===== */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-black text-slate-600">การฝึกอบรม (6 ทักษะ)</h2>
                <span className="text-[11px] font-bold text-[#D85315]">
                  ควรเน้น: {weakestSkill.labelTh.split(" ")[0]}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {TRAINING_SKILLS.map((skill) => {
                  const Icon = skill.icon;
                  const isWeakest = weakestSkill.skill === skill.key;
                  return (
                    <Link
                      key={skill.key}
                      href={`/practice/${skill.key}`}
                      className={`card-duo py-3.5 px-2 flex flex-col items-center gap-2 hover:border-[#F26522] hover:-translate-y-0.5 transition-all ${
                        isWeakest ? "border-orange-300 bg-orange-50/30" : ""
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-orange-50 text-[#F26522] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-extrabold text-slate-700">
                        {skill.labelTh}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* ===== เตรียมสอบ (2x2 Cards สไตล์รูปที่ 1) ===== */}
            <div className="space-y-2.5">
              <h2 className="text-xs font-black text-slate-600 px-1">เตรียมสอบ</h2>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/mock"
                  className="card-duo p-4 space-y-2.5 hover:border-[#F26522] hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800">ข้อสอบ</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Mini-Mock จับเวลา 20 ข้อ
                    </div>
                  </div>
                </Link>

                <Link
                  href="/theory"
                  className="card-duo p-4 space-y-2.5 hover:border-[#F26522] hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800">ทฤษฎี</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      ความรู้พื้นฐาน & ทริค
                    </div>
                  </div>
                </Link>

                <Link
                  href="/mistakes"
                  className="card-duo p-4 space-y-2.5 hover:border-rose-300 hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800">
                      ข้อที่ตอบผิด
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {unresolvedMistakes > 0
                        ? `รอซ่อม ${unresolvedMistakes} ข้อ (+10 XP)`
                        : "ไม่มีข้อค้างซ่อม เยี่ยมมาก!"}
                    </div>
                  </div>
                </Link>

                <Link
                  href="/dashboard"
                  className="card-duo p-4 space-y-2.5 hover:border-[#F26522] hover:-translate-y-0.5 transition-all"
                >
                  <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-black text-slate-800">
                      สถิติ & จุดอ่อน
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      วิเคราะห์คะแนน 6 ทักษะ
                    </div>
                  </div>
                </Link>
              </div>

              {/* การ์ด Leaderboard กู้คืนบนหน้าแรก (คู่กับแดชบอร์ดสถิติ) */}
              <Link
                href="/leaderboard"
                className="card-duo p-4 flex items-center justify-between gap-3 bg-gradient-to-r from-amber-50/80 via-white to-orange-50/60 border-amber-200/90 hover:border-[#F26522] hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-black text-slate-800">
                      Leaderboard 🏆 อันดับผู้เรียน
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">
                      XP สะสมของคุณ {state.profile.totalXp} XP · ดูอันดับเพื่อนชาวลาดกระบัง
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-amber-500 shrink-0" />
              </Link>
            </div>

            {/* ===== การ์ดชวน Guest ล็อกอิน Google เพื่อบันทึกความคืบหน้า ===== */}
            {state.profile.isGuest && (
              <div className="rounded-3xl p-5 bg-gradient-to-br from-[#F26522] to-[#FF8A4C] text-white space-y-3 shadow-md shadow-orange-200/70">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-extrabold">
                    โหมด Guest · {state.profile.totalXp} XP
                  </span>
                  <Sparkles className="w-5 h-5 text-amber-200" />
                </div>
                <div>
                  <h3 className="text-base font-black">
                    ล็อกอิน Google บันทึกความคืบหน้าถาวร!
                  </h3>
                  <p className="text-xs text-orange-50 mt-1">
                    XP, วันสอบ และคลังข้อผิดที่เล่นไว้จะถูกโอนเข้าบัญชีให้อัตโนมัติ ฟรี 100%
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="w-full py-2.5 rounded-2xl bg-white text-[#D85315] font-black text-xs hover:bg-orange-50 transition-colors"
                >
                  เข้าสู่ระบบด้วย Google 1 คลิก
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===== Compact Modal แก้ไขวันสอบ / เป้าคะแนน (ไม่เปิดให้เข้า Onboarding ซ้ำ) ===== */}
      {showPlanModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowPlanModal(false)}
        >
          <form
            onSubmit={handleSavePlan}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm card-duo p-6 space-y-5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">
                แก้ไขวันสอบ / เป้าคะแนน
              </h3>
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
                aria-label="ปิดหน้าต่าง"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-slate-600 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
                <span>วันที่จะสอบ TOEIC</span>
              </label>
              <input
                type="date"
                value={draftExamDate}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setDraftExamDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] focus:outline-none text-sm font-bold text-slate-800 bg-[#FFFBF7]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-slate-600 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#F26522]" />
                <span>เป้าคะแนน (Target Score)</span>
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {TARGET_PRESETS.map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setDraftTargetScore(score)}
                    className={`py-2 rounded-xl text-xs font-black border-2 transition-all ${
                      draftTargetScore === score
                        ? "bg-[#F26522] text-white border-[#C4470E]"
                        : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowPlanModal(false)}
                className="flex-1 py-2.5 btn-3d-white text-xs"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 btn-3d-orange text-xs"
              >
                บันทึกการเปลี่ยนแปลง
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
