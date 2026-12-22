"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Target,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Clock,
  Award,
  Layers,
  CheckCircle2,
  Calendar,
  Pencil,
  X,
  Headphones,
  BookOpen,
  FileText,
  Languages,
  Mic,
  PenLine,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UNITS, FLASHCARDS } from "@/data";
import { calculateEstimatedToeic, getSkillAccuracy, getWeakestSkill } from "@/lib/scoring";
import { SkillType } from "@/types";
import RadarChart from "@/components/RadarChart";

const TARGET_OPTIONS = [450, 500, 550, 600, 700];
const DAILY_OPTIONS = [10, 15, 20, 30];

const SKILL_META: Record<
  SkillType,
  {
    name: string;
    nameTh: string;
    tip: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  listening: {
    name: "Listening",
    nameTh: "การฟัง Part 1-4",
    tip: "จับคำขึ้นต้นคำถาม Wh-Questions (Who, When, Where) ให้แม่นใน 2 วินาทีแรก",
    icon: Headphones,
  },
  reading: {
    name: "Reading",
    nameTh: "การอ่านอีเมล/ประกาศ",
    tip: "อ่านคำถามก่อนแล้วค่อยสแกนหาคีย์เวิร์ด (วันที่, ชื่อ, วัตถุประสงค์)",
    icon: BookOpen,
  },
  grammar: {
    name: "Grammar",
    nameTh: "ไวยากรณ์ Part 5",
    tip: "ฝึกจับจุด Parts of Speech, Tenses และ Prepositions ที่ออกบ่อย",
    icon: FileText,
  },
  vocab: {
    name: "Vocabulary",
    nameTh: "คำศัพท์ธุรกิจ",
    tip: "ทบทวน Flashcard วันละ 10 คำ และเน้นคำศัพท์ออฟฟิศ/การเดินทาง",
    icon: Languages,
  },
  speaking: {
    name: "Speaking",
    nameTh: "การพูดออกเสียง",
    tip: "ฝึกอ่านประโยคสั้น ๆ ตามเสียงตัวอย่าง เน้นคำสำคัญและจังหวะการหยุดพัก",
    icon: Mic,
  },
  writing: {
    name: "Writing",
    nameTh: "การเขียนประโยค/อีเมล",
    tip: "ฝึกวางโครงสร้าง Subject + Verb + Object และใส่คำเชื่อมให้ครบประเด็น",
    icon: PenLine,
  },
};

export default function DashboardPage() {
  const { state, setTargetScore, updateStudyPlan } = useApp();
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [draftDate, setDraftDate] = useState(state.profile.examDate || "");
  const [draftTarget, setDraftTarget] = useState(state.profile.targetScore || 500);
  const [draftDaily, setDraftDaily] = useState(state.profile.dailyGoalQuestions || 15);

  const openPlanModal = () => {
    setDraftDate(state.profile.examDate || "");
    setDraftTarget(state.profile.targetScore || 500);
    setDraftDaily(state.profile.dailyGoalQuestions || 15);
    setShowPlanModal(true);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    updateStudyPlan({
      examDate: draftDate || undefined,
      targetScore: draftTarget,
      dailyGoalQuestions: draftDaily,
    });
    setShowPlanModal(false);
  };

  const completedLessonsCount = Object.keys(state.completedLessons).length;
  const estimatedToeic = calculateEstimatedToeic(
    state.skillStats,
    completedLessonsCount,
    state.mockAttempts
  );
  const weakestInfo = getWeakestSkill(state.skillStats);
  const weakestMeta = SKILL_META[weakestInfo.skill];
  const weakestAcc = weakestInfo.accuracy;

  const target = state.profile.targetScore;
  const progressPct = Math.min(100, Math.round((estimatedToeic / target) * 100));
  const totalLessons = UNITS.reduce((s, u) => s + u.lessons.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
            Smart Readiness Dashboard
          </h1>
          <p className="text-sm text-slate-500">
            วิเคราะห์ความพร้อมสอบ KMITL Exit Exam และจุดอ่อนรายทักษะแบบเรียลไทม์
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            type="button"
            onClick={openPlanModal}
            className="btn-3d-white px-4 py-2.5 text-sm inline-flex items-center gap-2"
          >
            <Pencil className="w-4 h-4 text-[#F26522]" />
            <span>แก้ไขวันสอบ / เป้าหมาย</span>
          </button>
          <Link href="/mock" className="btn-3d-orange px-5 py-2.5 text-sm inline-flex items-center gap-2">
            <span>ทำ Mini-Mock วัดระดับ</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* การ์ดใหญ่: Estimated TOEIC vs Target Score */}
      <div className="card-duo p-6 bg-gradient-to-br from-white via-orange-50/40 to-amber-50/50 border-orange-200/80 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F26522] uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              <span>Estimated TOEIC Score</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-5xl sm:text-6xl font-black text-[#F26522] leading-none">
                {estimatedToeic}
              </span>
              <span className="text-lg font-bold text-slate-400">/ 990</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 pt-1">
              {estimatedToeic >= target ? (
                <span className="text-emerald-600 font-bold">
                  🎉 ยินดีด้วย! คะแนนคาดการณ์ของคุณถึงเกณฑ์เป้าหมาย {target} แล้ว
                </span>
              ) : (
                <>
                  ต้องการอีก <strong className="text-[#F26522]">{target - estimatedToeic} คะแนน</strong>{" "}
                  เพื่อผ่านเป้าหมาย KMITL Exit Exam ({target})
                </>
              )}
            </p>
          </div>

          {/* ตัวเลือก Target Score */}
          <div className="space-y-2">
            <div className="text-xs font-extrabold text-slate-500 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-[#F26522]" />
              <span>เลือกเป้าหมายคะแนน (Target Score):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TARGET_OPTIONS.map((score) => (
                <button
                  key={score}
                  type="button"
                  onClick={() => setTargetScore(score)}
                  className={`px-4 py-2 rounded-2xl text-sm font-extrabold border-2 transition-all ${
                    target === score
                      ? "bg-[#F26522] text-white border-[#C4470E] shadow-sm"
                      : "bg-white text-slate-600 border-slate-200 hover:border-orange-300"
                  }`}
                >
                  {score === 600 ? "600+" : score}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-4 w-full rounded-full bg-slate-200/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#F26522] via-orange-400 to-amber-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-bold text-slate-500">
            <span>A2 Baseline (250)</span>
            <span className="text-[#F26522]">ความพร้อม {progressPct}%</span>
            <span>เป้าหมาย {target}</span>
          </div>
        </div>

        {/* สถิติย่อย 3 ช่อง */}
        <div className="grid grid-cols-3 gap-3 pt-1">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>ด่านที่ผ่าน</span>
            </div>
            <div className="text-xl font-black text-slate-800 mt-1">
              {completedLessonsCount}/{totalLessons}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Layers className="w-4 h-4 text-sky-500" />
              <span>คำศัพท์ที่จำได้</span>
            </div>
            <div className="text-xl font-black text-slate-800 mt-1">
              {state.knownFlashcards.length}/{FLASHCARDS.length}
            </div>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <Award className="w-4 h-4 text-amber-500" />
              <span>XP สะสม</span>
            </div>
            <div className="text-xl font-black text-slate-800 mt-1">{state.profile.totalXp}</div>
          </div>
        </div>
      </div>

      {/* กราฟเรดาร์ + การ์ดจุดอ่อนที่ควรซ่อม */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 card-duo p-6">
          <h2 className="font-extrabold text-lg text-slate-800 mb-3">
            กราฟวิเคราะห์ 6 ทักษะ (6-Skill Radar)
          </h2>
          <RadarChart skillStats={state.skillStats} size={280} />
        </div>

        <div className="lg:col-span-6 space-y-5">
          {/* Weakest Skill Callout */}
          <div className="card-duo p-6 border-amber-300 bg-amber-50/60 space-y-4">
            <div className="flex items-center gap-2 text-amber-700 font-extrabold text-sm">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>ทักษะที่ควรอัปเกรดด่วน (Weakest Skill)</span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-slate-800">
                  {weakestMeta.name}{" "}
                  <span className="text-base font-bold text-slate-500">({weakestMeta.nameTh})</span>
                </div>
                <p className="text-sm text-slate-600 mt-1">{weakestMeta.tip}</p>
              </div>
              <div className="text-3xl font-black text-[#F26522] shrink-0 ml-3">{weakestAcc}%</div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <Link
                href={`/practice/${weakestInfo.skill}`}
                className="btn-3d-orange px-5 py-2.5 text-sm inline-flex items-center gap-2"
              >
                <span>ฝึกทักษะ {weakestMeta.name} ทันที</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/mistakes" className="btn-3d-white px-4 py-2.5 text-sm">
                เปิดคลังข้อผิด
              </Link>
            </div>
          </div>

          {/* ประวัติการสอบ Mini-Mock */}
          <div className="card-duo p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-500" />
                <span>ประวัติการสอบ Mini-Mock</span>
              </h2>
              <span className="text-xs font-bold text-slate-400">
                {state.mockAttempts.length} ครั้ง
              </span>
            </div>

            {state.mockAttempts.length === 0 ? (
              <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-300 p-6 text-center space-y-2">
                <p className="text-sm font-bold text-slate-600">ยังไม่มีประวัติการสอบ Mini-Mock</p>
                <p className="text-xs text-slate-400">
                  ลองทำข้อสอบจำลอง 16 ข้อ (12 นาที) เพื่อประเมินคะแนน TOEIC ที่แม่นยำขึ้น
                </p>
                <Link href="/mock" className="inline-block btn-3d-blue px-4 py-2 text-xs mt-2">
                  เริ่มสอบ Mini-Mock
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {state.mockAttempts.map((attempt) => {
                  const mins = Math.floor(attempt.timeSpentSec / 60);
                  const secs = attempt.timeSpentSec % 60;
                  return (
                    <div
                      key={attempt.id}
                      className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80"
                    >
                      <div>
                        <div className="font-extrabold text-sm text-slate-800">
                          ได้ {attempt.score}/{attempt.totalQuestions} ข้อ
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {new Date(attempt.createdAt).toLocaleDateString("th-TH", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}{" "}
                          • ใช้เวลา {mins}:{String(secs).padStart(2, "0")} นาที
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold text-slate-400">Est. TOEIC</div>
                        <div className="text-lg font-black text-[#F26522]">
                          {attempt.estimatedToeic}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ทางลัดฝึกครบ 6 ทักษะ */}
      <div className="card-duo p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-extrabold text-lg text-slate-800">ฝึกแยกตามทักษะ (6 ทักษะ)</h2>
          <span className="text-xs font-bold text-slate-400">คลิกเพื่อเลือกบทเรียน</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {(Object.keys(SKILL_META) as SkillType[]).map((sk) => {
            const meta = SKILL_META[sk];
            const Icon = meta.icon;
            const stat = state.skillStats[sk] ?? { correct: 0, total: 0 };
            const acc = getSkillAccuracy(stat);
            return (
              <Link
                key={sk}
                href={`/practice/${sk}`}
                className="p-3.5 rounded-2xl bg-[#FFFBF7] border border-slate-200 hover:border-[#F26522] flex flex-col items-center text-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-full bg-orange-50 text-[#F26522] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-xs font-black text-slate-800">{meta.name}</div>
                <div className="text-[11px] font-extrabold text-[#F26522]">{acc}%</div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Modal แก้ไขแผนการสอบ */}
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
              <h3 className="text-base font-black text-slate-900">แก้ไขแผนการสอบ</h3>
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
                value={draftDate}
                min={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setDraftDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] focus:outline-none text-sm font-bold text-slate-800 bg-[#FFFBF7]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-slate-600 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-[#F26522]" />
                <span>เป้าคะแนน (Target Score)</span>
              </label>
              <div className="grid grid-cols-5 gap-1.5">
                {TARGET_OPTIONS.map((score) => (
                  <button
                    key={score}
                    type="button"
                    onClick={() => setDraftTarget(score)}
                    className={`py-2 rounded-xl text-xs font-black border-2 transition-all ${
                      draftTarget === score
                        ? "bg-[#F26522] text-white border-[#C4470E]"
                        : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
                    }`}
                  >
                    {score}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-slate-600">
                เป้าหมายรายวัน (Daily Goal)
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {DAILY_OPTIONS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setDraftDaily(count)}
                    className={`py-2 rounded-xl text-xs font-black border-2 transition-all ${
                      draftDaily === count
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-200 hover:border-orange-300"
                    }`}
                  >
                    {count} ข้อ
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
              <button type="submit" className="flex-1 py-2.5 btn-3d-orange text-xs">
                บันทึกแผน
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
