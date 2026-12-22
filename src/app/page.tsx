"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Star,
  Lock,
  Check,
  Sparkles,
  BookOpen,
  PenTool,
  FileText,
  Headphones,
  ShieldAlert,
  Timer,
  LogIn,
  Unlock,
  Target,
  ChevronRight,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UNITS } from "@/data";
import { calculateEstimatedToeic } from "@/lib/scoring";
import { SkillType } from "@/types";
import RadarChart from "@/components/RadarChart";

/** ไอคอนประจำแต่ละทักษะ */
function SkillIcon({ skill, className = "w-6 h-6" }: { skill: SkillType; className?: string }) {
  switch (skill) {
    case "vocab":
      return <BookOpen className={className} />;
    case "grammar":
      return <PenTool className={className} />;
    case "reading":
      return <FileText className={className} />;
    case "listening":
      return <Headphones className={className} />;
  }
}

const SKILL_LABEL: Record<SkillType, string> = {
  vocab: "Vocab",
  grammar: "Grammar",
  reading: "Reading",
  listening: "Listening",
};

/** ตำแหน่งเยื้องซ้าย-ขวา สร้างเส้นทาง S-Curve แบบ Duolingo */
const S_CURVE_OFFSETS = [0, 56, 84, 36];

export default function LearningPathPage() {
  const { state, openAuthModal } = useApp();
  // โหมดปลดล็อกทุกด่านสำหรับการนำเสนอ/ทดสอบ
  const [freeExplore, setFreeExplore] = useState(false);

  const completedCount = Object.keys(state.completedLessons).length;
  const estimatedToeic = calculateEstimatedToeic(
    state.skillStats,
    completedCount,
    state.mockAttempts
  );
  const totalLessons = UNITS.reduce((sum, u) => sum + u.lessons.length, 0);
  const unresolvedMistakes = state.mistakes.filter((m) => !m.resolved).length;
  const readinessPct = Math.min(100, Math.round((estimatedToeic / state.profile.targetScore) * 100));

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* ===== คอลัมน์ซ้าย: เส้นทางด่านการเรียนรู้ (Skill Tree) ===== */}
      <div className="xl:col-span-8 space-y-6">
        {/* แบนเนอร์ต้อนรับ + ปุ่มสลับ Free Explore */}
        <div className="card-duo p-5 bg-gradient-to-br from-orange-50 via-white to-amber-50/70 border-orange-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>เส้นทางสู่ KMITL Exit Exam ({completedCount}/{totalLessons} ด่าน)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800">
              สวัสดี {state.profile.displayName}! พร้อมลุย TOEIC วันนี้ไหม?
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              ไต่ระดับจากพื้นฐาน A2 จนถึง B1+ ผ่าน 16 ด่านสั้นๆ พร้อมคำอธิบายภาษาไทยทุกข้อ
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFreeExplore((v) => !v)}
            className={`shrink-0 px-3.5 py-2 rounded-2xl text-xs font-extrabold border-2 flex items-center gap-1.5 transition-all ${
              freeExplore
                ? "bg-emerald-50 border-emerald-400 text-emerald-700"
                : "bg-white border-slate-200 text-slate-600 hover:border-orange-300"
            }`}
            title="ปลดล็อกทุกด่านเพื่อทดสอบได้ทันที"
          >
            <Unlock className="w-4 h-4" />
            <span>{freeExplore ? "ปลดล็อกทุกด่านแล้ว" : "ปลดล็อกทุกด่าน (Demo)"}</span>
          </button>
        </div>

        {/* แสดงทั้ง 4 Units */}
        <div className="space-y-8">
          {UNITS.map((unit) => {
            const unitCompleted = unit.lessons.filter((l) => Boolean(state.completedLessons[l.id])).length;

            return (
              <section key={unit.id} className="space-y-5">
                {/* หัว Unit */}
                <div
                  className="rounded-3xl p-5 text-white shadow-md flex items-center justify-between gap-4"
                  style={{
                    background: `linear-gradient(135deg, ${unit.accentColor || "#F26522"}, #FF8A4C)`,
                  }}
                >
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full mb-1.5">
                      <span>Unit {unit.id}</span>
                      <span>•</span>
                      <span>CEFR {unit.level}</span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold">{unit.title}</h2>
                    <p className="text-xs sm:text-sm text-white/90 mt-0.5">{unit.descriptionTh}</p>
                  </div>
                  <div className="shrink-0 text-right bg-white/15 backdrop-blur-sm rounded-2xl px-3.5 py-2">
                    <div className="text-lg font-black leading-none">
                      {unitCompleted}/{unit.lessons.length}
                    </div>
                    <div className="text-[10px] font-bold text-white/90 mt-1">ผ่านแล้ว</div>
                  </div>
                </div>

                {/* เส้นทางด่านแบบ S-Curve */}
                <div className="relative py-4 flex flex-col items-center gap-7">
                  {unit.lessons.map((lesson, idx) => {
                    const progress = state.completedLessons[lesson.id];
                    const isCompleted = Boolean(progress);
                    const prevLesson = idx > 0 ? unit.lessons[idx - 1] : null;
                    // ด่านแรกของทุก Unit เปิดให้ทดลองเล่นได้ทันที เพื่อให้ผู้ทดสอบ/อาจารย์ลองได้ทุกระดับ A2-B1+
                    const isUnlocked =
                      freeExplore ||
                      idx === 0 ||
                      isCompleted ||
                      (prevLesson ? Boolean(state.completedLessons[prevLesson.id]) : false);

                    const offset = S_CURVE_OFFSETS[idx % S_CURVE_OFFSETS.length] * (unit.id % 2 === 0 ? -1 : 1);

                    return (
                      <div
                        key={lesson.id}
                        className="relative flex flex-col items-center"
                        style={{ transform: `translateX(${offset}px)` }}
                      >
                        {/* ดาว 3 ดวงด้านบน */}
                        <div className="flex items-center gap-1 mb-1.5 h-5">
                          {[1, 2, 3].map((starNum) => (
                            <Star
                              key={starNum}
                              className={`w-4 h-4 ${
                                progress && progress.stars >= starNum
                                  ? "text-amber-400 fill-amber-400 drop-shadow-sm"
                                  : "text-slate-200 fill-slate-200"
                              }`}
                            />
                          ))}
                        </div>

                        {/* ปุ่มด่านทรงกลม 3D */}
                        {isUnlocked ? (
                          <Link
                            href={`/learn/${lesson.id}`}
                            className={`group relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-150 active:translate-y-1 ${
                              isCompleted
                                ? "bg-[#58CC02] text-white border-b-[6px] border-[#46A302] hover:bg-[#61e002] shadow-lg shadow-lime-200"
                                : "bg-[#F26522] text-white border-b-[6px] border-[#C4470E] hover:bg-[#ff7330] shadow-lg shadow-orange-200 ring-4 ring-orange-200/70"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="w-9 h-9 stroke-[3]" />
                            ) : (
                              <SkillIcon skill={lesson.skill} className="w-8 h-8" />
                            )}
                            <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-white text-slate-700 border-2 border-slate-200 flex items-center justify-center text-xs shadow-sm">
                              {lesson.icon}
                            </span>
                          </Link>
                        ) : (
                          <div className="relative w-20 h-20 rounded-full bg-slate-200 text-slate-400 border-b-[6px] border-slate-300 flex items-center justify-center cursor-not-allowed">
                            <Lock className="w-7 h-7" />
                          </div>
                        )}

                        {/* ป้ายชื่อด่าน */}
                        <div className="mt-2.5 text-center max-w-[200px]">
                          <div className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-extrabold text-slate-500 uppercase mb-0.5">
                            {SKILL_LABEL[lesson.skill]} • +{lesson.xpReward} XP
                          </div>
                          <div className="font-extrabold text-sm text-slate-800 leading-tight">
                            {lesson.title}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">{lesson.subtitleTh}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* ===== คอลัมน์ขวา: สรุปความพร้อม Exit Exam + Radar + ทางลัด ===== */}
      <aside className="xl:col-span-4 space-y-5 xl:sticky xl:top-7">
        {/* การ์ดคาดการณ์คะแนน TOEIC */}
        <div className="card-duo p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-extrabold text-slate-800">
              <Target className="w-5 h-5 text-[#F26522]" />
              <span>Exit Exam Readiness</span>
            </div>
            <Link
              href="/dashboard"
              className="text-xs font-bold text-[#F26522] hover:underline flex items-center"
            >
              ดูละเอียด <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <div className="text-xs font-bold text-slate-400">คะแนนคาดการณ์</div>
              <div className="text-4xl font-black text-[#F26522] leading-none mt-1">
                {estimatedToeic}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-slate-400">เป้าหมาย Exit Exam</div>
              <div className="text-xl font-extrabold text-slate-700">{state.profile.targetScore}</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="h-3.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F26522] to-amber-400 transition-all duration-500"
                style={{ width: `${readinessPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-bold text-slate-500">
              <span>ความพร้อม {readinessPct}%</span>
              <span>
                {estimatedToeic >= state.profile.targetScore
                  ? "🎉 พร้อมสอบ Exit Exam!"
                  : `อีก ${state.profile.targetScore - estimatedToeic} คะแนนถึงเป้า`}
              </span>
            </div>
          </div>
        </div>

        {/* Mini Radar Chart */}
        <div className="card-duo p-5">
          <h3 className="font-extrabold text-sm text-slate-800 mb-2">สมดุล 4 ทักษะ TOEIC</h3>
          <RadarChart skillStats={state.skillStats} size={220} compact />
        </div>

        {/* ทางลัด Mistake Vault & Mini-Mock */}
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/mistakes"
            className="card-duo p-4 hover:border-rose-300 transition-colors flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <ShieldAlert className="w-6 h-6 text-rose-500" />
              {unresolvedMistakes > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-xs font-extrabold">
                  {unresolvedMistakes}
                </span>
              )}
            </div>
            <div>
              <div className="font-extrabold text-sm text-slate-800">คลังข้อผิด</div>
              <div className="text-[11px] text-slate-500">ซ่อมจุดอ่อน +10 XP</div>
            </div>
          </Link>

          <Link
            href="/mock"
            className="card-duo p-4 hover:border-sky-300 transition-colors flex flex-col justify-between gap-2"
          >
            <Timer className="w-6 h-6 text-sky-500" />
            <div>
              <div className="font-extrabold text-sm text-slate-800">Mini-Mock</div>
              <div className="text-[11px] text-slate-500">จับเวลา 12 นาที</div>
            </div>
          </Link>
        </div>

        {/* Guest-to-Google Login CTA */}
        {state.profile.isGuest && (
          <div className="rounded-3xl p-5 bg-gradient-to-br from-slate-800 to-slate-900 text-white space-y-3 shadow-md">
            <div className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
              บันทึกความคืบหน้าถาวร
            </div>
            <p className="text-sm font-bold leading-relaxed">
              ล็อกอินด้วย Google 1 คลิก เพื่อโอน{" "}
              <span className="text-amber-300">{state.profile.totalXp} XP</span>{" "}
              ขึ้นบอร์ดอันดับและซิงก์ข้ามอุปกรณ์!
            </p>
            <button
              type="button"
              onClick={openAuthModal}
              className="w-full btn-3d-orange py-2.5 text-sm flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>เข้าสู่ระบบด้วย Google</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
