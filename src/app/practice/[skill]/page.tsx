"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Headphones,
  BookOpen,
  FileText,
  Languages,
  Mic,
  PenLine,
  GraduationCap,
  Lightbulb,
  CheckCircle2,
  Star,
  ChevronDown,
  ChevronUp,
  Play,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getLessonsBySkill, getTheoryBySkill } from "@/data";
import { getSkillAccuracy, SKILL_LABELS_TH } from "@/lib/scoring";
import type { SkillType } from "@/types";

const VALID_SKILLS: SkillType[] = [
  "listening",
  "reading",
  "grammar",
  "vocab",
  "speaking",
  "writing",
];

const SKILL_ICON: Record<SkillType, React.ComponentType<{ className?: string }>> = {
  listening: Headphones,
  reading: BookOpen,
  grammar: FileText,
  vocab: Languages,
  speaking: Mic,
  writing: PenLine,
};

const SKILL_DESC_TH: Record<SkillType, string> = {
  listening: "ฝึกจับประเด็นจากบทสนทนาและคำถาม Part 1–4 พร้อมเสียง US / UK",
  reading: "ฝึกอ่านอีเมล ประกาศ และจับคีย์เวิร์ดให้ทันเวลาเหมือนสนามสอบจริง",
  grammar: "สรุปไวยากรณ์ออกบ่อย Part 5–6 พร้อมทริคตัดช้อยส์ไว",
  vocab: "คลังคำศัพท์ธุรกิจที่เจอบ่อยใน TOEIC ตั้งแต่ออฟฟิศจนถึงการเดินทาง",
  speaking: "ฝึกอ่านออกเสียงด้วยไมค์ (Web Speech) พร้อมตรวจคำตรงอัตโนมัติ",
  writing: "ฝึกเขียนประโยคและอีเมลสั้น เช็กจำนวนคำและคีย์เวิร์ดแบบเรียลไทม์",
};

/**
 * หน้าเลือกด่าน/พาร์ทแยกตามทักษะ (Session / Part Picker)
 * - แสดงภาพรวมความแม่นยำของทักษะนั้น
 * - รวมหัวข้อทฤษฎีที่เกี่ยวข้อง (พับเก็บได้)
 * - แสดงครบทั้ง 4 Unit พร้อมพรีวิว Mini-Lesson ก่อนกดเข้าเรียน
 */
export default function PracticeSkillPage() {
  const params = useParams<{ skill: string }>();
  const rawSkill = params?.skill ?? "";
  const isValidSkill = VALID_SKILLS.includes(rawSkill as SkillType);
  const skill = rawSkill as SkillType;

  const { state } = useApp();
  const [openTheoryIds, setOpenTheoryIds] = useState<Record<string, boolean>>({});

  const lessonEntries = useMemo(
    () => (isValidSkill ? getLessonsBySkill(skill) : []),
    [isValidSkill, skill]
  );
  const theoryTopics = useMemo(
    () => (isValidSkill ? getTheoryBySkill(skill) : []),
    [isValidSkill, skill]
  );

  // Fallback เมื่อ URL ไม่ตรงกับ 6 ทักษะ
  if (!isValidSkill) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <div className="text-5xl">🧭</div>
        <h1 className="text-2xl font-black text-slate-800">ไม่พบทักษะที่คุณเลือก</h1>
        <p className="text-sm text-slate-500">
          เลือกฝึกได้จาก 6 ทักษะหลัก: การฟัง, การอ่าน, ไวยากรณ์, คำศัพท์, การพูด และการเขียน
        </p>
        <Link href="/" className="btn-3d-orange inline-flex items-center gap-2 px-6 py-3 text-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>กลับหน้าหลัก</span>
        </Link>
      </div>
    );
  }

  const Icon = SKILL_ICON[skill];
  const stat = state.skillStats[skill] ?? { correct: 0, total: 0 };
  const accuracy = getSkillAccuracy(stat);
  const completedInSkill = lessonEntries.filter(({ lesson }) =>
    Boolean(state.completedLessons[lesson.id])
  ).length;

  const toggleTheory = (id: string) => {
    setOpenTheoryIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 lg:pb-12 space-y-6">
      {/* ลิงก์กลับหน้าหลัก */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 hover:text-[#F26522] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>กลับหน้าหลัก</span>
      </Link>

      {/* Header Card */}
      <div className="card-duo p-6 bg-gradient-to-br from-[#FFF3EC] via-[#FFFBF7] to-white border-orange-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F26522] to-[#FF8A4C] text-white flex items-center justify-center shadow-md shadow-orange-200 shrink-0">
            <Icon className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-extrabold text-[#F26522] uppercase tracking-wider">
              TOEIC Practice Hub
            </div>
            <h1 className="text-2xl font-black text-slate-900">
              {SKILL_LABELS_TH[skill]}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">{SKILL_DESC_TH[skill]}</p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="text-center px-3.5 py-2 rounded-2xl bg-white border border-orange-200">
              <div className="text-lg font-black text-[#F26522] leading-none">{accuracy}%</div>
              <div className="text-[10px] font-bold text-slate-400 mt-1">
                แม่นยำ ({stat.correct}/{stat.total})
              </div>
            </div>
            <div className="text-center px-3.5 py-2 rounded-2xl bg-white border border-slate-200">
              <div className="text-lg font-black text-slate-800 leading-none">
                {completedInSkill}/{lessonEntries.length}
              </div>
              <div className="text-[10px] font-bold text-slate-400 mt-1">ด่านที่จบ</div>
            </div>
          </div>

          <Link
            href="/theory"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D85315] hover:underline"
          >
            <GraduationCap className="w-4 h-4" />
            <span>เปิดคลังทฤษฎีทั้งหมด</span>
          </Link>
        </div>
      </div>

      {/* ===== ทฤษฎีที่เกี่ยวข้อง (พับ/กางอ่านได้ในหน้าเดียว) ===== */}
      {theoryTopics.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-800 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#F26522]" />
              <span>สรุปทฤษฎี & ทริคก่อนลงมือ ({theoryTopics.length} หัวข้อ)</span>
            </h2>
          </div>

          <div className="space-y-2.5">
            {theoryTopics.map((topic) => {
              const isOpen = Boolean(openTheoryIds[topic.id]);
              return (
                <div key={topic.id} className="card-duo overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleTheory(topic.id)}
                    className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-orange-50/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-black">
                          {topic.level}
                        </span>
                        <span className="text-xs font-bold text-slate-400 truncate">
                          {topic.subtitleEn}
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-slate-800 mt-1">
                        {topic.titleTh}
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 border-t border-slate-100 bg-[#FFFBF7] space-y-3 text-xs">
                      <p className="text-slate-600 leading-relaxed">{topic.summaryTh}</p>
                      <div className="grid gap-2">
                        {topic.keyPoints.map((pt, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-2xl bg-white border border-slate-200/80 space-y-1"
                          >
                            <div className="font-extrabold text-slate-800">{pt.heading}</div>
                            <div className="text-slate-600">{pt.detailTh}</div>
                            <div className="text-[#D85315] font-semibold">
                              Ex: {pt.exampleEn}{" "}
                              <span className="text-slate-400 font-normal">({pt.exampleTh})</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="p-3 rounded-2xl bg-orange-50 border border-orange-200 text-slate-700 font-semibold flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-[#D85315]">TOEIC Hack:</strong> {topic.toeicHackTh}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== รายการด่านทั้งหมด 4 Units ===== */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-800 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F26522]" />
            <span>เลือกบทเรียนเพื่อฝึก ({lessonEntries.length} ด่าน)</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {lessonEntries.map(({ unit, lesson }) => {
            const progress = state.completedLessons[lesson.id];
            const isDone = Boolean(progress);

            return (
              <div
                key={lesson.id}
                className={`card-duo p-5 flex flex-col justify-between gap-4 transition-all ${
                  isDone ? "border-emerald-200/90 bg-emerald-50/20" : "hover:border-orange-300"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-orange-50 text-[#D85315] text-[11px] font-black border border-orange-200">
                      Unit {lesson.unitId} • {unit.level}
                    </span>

                    {isDone ? (
                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-0.5">
                          {[1, 2, 3].map((s) => (
                            <Star
                              key={s}
                              className={`w-3.5 h-3.5 ${
                                progress.stars >= s
                                  ? "text-amber-400 fill-amber-400"
                                  : "text-slate-200 fill-slate-200"
                              }`}
                            />
                          ))}
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      </div>
                    ) : (
                      <span className="text-[11px] font-bold text-slate-400">
                        +{lesson.xpReward} XP
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base font-black text-slate-900">{lesson.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{lesson.subtitleTh}</p>
                  </div>

                  {/* Mini-Lesson preview */}
                  {lesson.studyGuide && (
                    <div className="rounded-2xl bg-[#FFFBF7] border border-orange-200/70 px-3.5 py-2.5 text-xs">
                      <div className="text-[10px] font-extrabold text-[#F26522] uppercase">
                        Mini-Lesson 1 นาที
                      </div>
                      <div className="font-bold text-slate-700 mt-0.5">
                        {lesson.studyGuide.titleTh}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  href={`/learn/${lesson.id}`}
                  className={`w-full py-2.5 px-4 text-xs sm:text-sm inline-flex items-center justify-center gap-2 ${
                    isDone ? "btn-3d-white" : "btn-3d-orange"
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isDone ? "ทบทวน + ฝึก 5 ข้อ" : "เข้าเรียน + ฝึก 5 ข้อ"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
