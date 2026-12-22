"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Lightbulb,
  Headphones,
  FileText,
  Languages,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { THEORY_TOPICS, UNITS } from "@/data";
import type { SkillType } from "@/types";

const FILTER_TABS: { key: "all" | SkillType; label: string }[] = [
  { key: "all", label: "ทั้งหมด (6)" },
  { key: "grammar", label: "ไวยากรณ์" },
  { key: "vocab", label: "คำศัพท์" },
  { key: "listening", label: "การฟัง" },
  { key: "reading", label: "การอ่าน" },
];

const SKILL_ICON: Record<SkillType, React.ComponentType<{ className?: string }>> = {
  grammar: FileText,
  vocab: Languages,
  listening: Headphones,
  reading: BookOpen,
};

/**
 * หน้า "ทฤษฎี / ความรู้พื้นฐาน TOEIC" (A2 → B1+ Exit Exam)
 * สรุปสูตรและทริคตัดช้อยส์อ่านง่าย พร้อมปุ่มลัดเข้าฝึกด่านทักษะนั้นทันที
 */
export default function TheoryPage() {
  const [filter, setFilter] = useState<"all" | SkillType>("all");

  const filteredTopics =
    filter === "all"
      ? THEORY_TOPICS
      : THEORY_TOPICS.filter((t) => t.skill === filter);

  const getFirstLessonForSkill = (skill: SkillType) => {
    for (const u of UNITS) {
      const found = u.lessons.find((l) => l.skill === skill);
      if (found) return found.id;
    }
    return "u1-l1";
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-24 lg:pb-10 space-y-6">
      {/* Header */}
      <div className="card-duo p-6 bg-gradient-to-r from-[#FFF3EC] to-white border-orange-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F26522]">
            <GraduationCap className="w-4 h-4" />
            <span>TOEIC Exit Exam Cheat Sheet (A2 → B1+)</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900">
            ทฤษฎีและความรู้พื้นฐาน
          </h1>
          <p className="text-sm text-slate-500">
            สรุปสูตรออกสอบบ่อย + ทริคตัดช้อยส์ อ่านทบทวน 3 นาทีก่อนลงสนามฝึก
          </p>
        </div>

        <Link
          href="/flashcards"
          className="btn-3d-orange px-4 py-2.5 text-xs inline-flex items-center gap-2 self-start sm:self-center shrink-0"
        >
          <span>ท่อง Flashcards 64 คำ</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold border-2 transition-all ${
                active
                  ? "bg-[#F26522] text-white border-[#C4470E]"
                  : "bg-white text-slate-600 border-slate-200 hover:border-orange-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Theory Cards */}
      <div className="space-y-5">
        {filteredTopics.map((topic) => {
          const Icon = SKILL_ICON[topic.skill];
          return (
            <article key={topic.id} className="card-duo p-6 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-[#F26522] border border-orange-200 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-black">
                        {topic.level}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {topic.subtitleEn}
                      </span>
                    </div>
                    <h2 className="text-lg font-black text-slate-900 mt-1">
                      {topic.titleTh}
                    </h2>
                  </div>
                </div>

                <Link
                  href={`/learn/${getFirstLessonForSkill(topic.skill)}`}
                  className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#D85315] text-xs font-extrabold inline-flex items-center gap-1 transition-colors"
                >
                  <span>ลองฝึกทันที</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {topic.summaryTh}
              </p>

              {/* Key Points */}
              <div className="grid gap-3">
                {topic.keyPoints.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5"
                  >
                    <h3 className="text-sm font-extrabold text-slate-800">
                      {pt.heading}
                    </h3>
                    <p className="text-xs text-slate-600">{pt.detailTh}</p>
                    <div className="pt-1 text-xs">
                      <span className="font-bold text-slate-800">Ex: </span>
                      <span className="font-semibold text-[#D85315]">
                        {pt.exampleEn}
                      </span>
                      <div className="text-slate-500 mt-0.5">→ {pt.exampleTh}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* TOEIC Hack Box */}
              <div className="p-4 rounded-2xl bg-orange-50/90 border border-orange-200 flex items-start gap-2.5 text-xs">
                <Lightbulb className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
                <div>
                  <span className="font-black text-[#D85315]">TOEIC Hack: </span>
                  <span className="font-semibold text-slate-700">
                    {topic.toeicHackTh}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
