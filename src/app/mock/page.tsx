"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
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
  Headphones,
  BookOpen,
  FileText,
  Languages,
  ArrowLeft,
  Flag,
  Clock,
  ClipboardCheck,
  Target,
  Sparkles,
  History,
  MinusCircle,
  Mic,
  PenLine,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { MOCK_QUESTIONS, QUESTIONS, PLACEMENT_QUESTIONS, UNITS } from "@/data";
import { calculateEstimatedToeic, createEmptySkillStats, getSkillAccuracy } from "@/lib/scoring";
import { playClick, playLevelUp, stopSpeaking } from "@/lib/sound";
import type { Question, SkillType } from "@/types";
import ListeningPlayer from "@/components/ListeningPlayer";

const CHOICE_LETTERS = ["A", "B", "C", "D"] as const;
const ALL_SKILLS: SkillType[] = [
  "listening",
  "reading",
  "grammar",
  "vocab",
  "speaking",
  "writing",
];
const SUITE_STORAGE_KEY = "kmitl-mock-suite-history-v1";

// เวลาเฉลี่ยต่อข้อให้สมดุลตามทักษะจริงของข้อสอบ TOEIC
const SECONDS_PER_SKILL: Record<SkillType, number> = {
  vocab: 30, // Part 5 ศัพท์ ~30 วิ/ข้อ
  grammar: 40, // Part 5-6 ไวยากรณ์ ~40 วิ/ข้อ
  listening: 45, // Part 2-4 ฟัง + เผื่อฟังซ้ำ ~45 วิ/ข้อ
  reading: 75, // Part 7 อ่านบทความ ~75 วิ/ข้อ
  speaking: 45, // Speaking ~45 วิ/ข้อ
  writing: 60, // Writing ~60 วิ/ข้อ
};

const SKILL_META: Record<
  SkillType,
  {
    labelEn: string;
    labelTh: string;
    short: string;
    badgeCls: string;
    barCls: string;
    icon: React.ComponentType<{ className?: string }>;
  }
> = {
  listening: {
    labelEn: "Listening",
    labelTh: "การฟัง",
    short: "L",
    badgeCls: "bg-sky-50 text-sky-700 border-sky-200",
    barCls: "bg-sky-500",
    icon: Headphones,
  },
  reading: {
    labelEn: "Reading",
    labelTh: "การอ่าน",
    short: "R",
    badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200",
    barCls: "bg-emerald-500",
    icon: BookOpen,
  },
  grammar: {
    labelEn: "Grammar",
    labelTh: "ไวยากรณ์",
    short: "G",
    badgeCls: "bg-violet-50 text-violet-700 border-violet-200",
    barCls: "bg-violet-500",
    icon: FileText,
  },
  vocab: {
    labelEn: "Vocabulary",
    labelTh: "คำศัพท์",
    short: "V",
    badgeCls: "bg-amber-50 text-amber-700 border-amber-200",
    barCls: "bg-amber-500",
    icon: Languages,
  },
  speaking: {
    labelEn: "Speaking",
    labelTh: "การพูด",
    short: "S",
    badgeCls: "bg-orange-50 text-[#D85315] border-orange-200",
    barCls: "bg-[#F26522]",
    icon: Mic,
  },
  writing: {
    labelEn: "Writing",
    labelTh: "การเขียน",
    short: "W",
    badgeCls: "bg-rose-50 text-rose-700 border-rose-200",
    barCls: "bg-rose-500",
    icon: PenLine,
  },
};

type ExamMode = "full" | "mini";
type ReviewFilter = "all" | "wrong" | "unanswered" | "correct";

interface ExamSuite {
  id: string;
  mode: ExamMode;
  tag: string;
  title: string;
  subtitle: string;
  questions: Question[];
  durationSec: number;
  primarySkill?: SkillType;
  difficulty: "A2" | "A2+" | "B1" | "B1+" | "Mix";
}

interface SuiteRecord {
  bestScore: number;
  total: number;
  lastScore: number;
  lastToeic: number;
  lastTimeSec: number;
  attempts: number;
  completedAt: string;
}

function calcBalancedSeconds(questions: Question[]): number {
  const raw = questions.reduce((sum, q) => sum + SECONDS_PER_SKILL[q.skill], 0);
  // ปัดขึ้นเป็นนาทีเต็มที่อ่านง่าย (อย่างน้อย 3 นาที)
  return Math.max(180, Math.ceil(raw / 60) * 60);
}

function countBySkill(questions: Question[]): Record<SkillType, number> {
  return questions.reduce<Record<SkillType, number>>(
    (acc, q) => {
      acc[q.skill] = (acc[q.skill] ?? 0) + 1;
      return acc;
    },
    { listening: 0, reading: 0, grammar: 0, vocab: 0, speaking: 0, writing: 0 }
  );
}

function formatClock(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function buildExamSuites(): ExamSuite[] {
  const fullSuites: ExamSuite[] = [
    {
      id: "mini-mock-main",
      mode: "full",
      tag: "Test 1 • มาตรฐาน",
      title: "Mini-Mock 1: ชุดจำลอง KMITL",
      subtitle: "ครบ 4 ทักษะ Part 2–7 แนวข้อสอบจริง",
      questions: MOCK_QUESTIONS,
      durationSec: calcBalancedSeconds(MOCK_QUESTIONS),
      difficulty: "Mix",
    },
    {
      id: "mini-mock-placement",
      mode: "full",
      tag: "Test 2 • สปีด",
      title: "Mini-Mock 2: Quick Diagnostic",
      subtitle: "วัดระดับสั้นครบ 4 ทักษะ จับเวลาเร่งสปีด",
      questions: PLACEMENT_QUESTIONS,
      durationSec: calcBalancedSeconds(PLACEMENT_QUESTIONS),
      difficulty: "Mix",
    },
  ];

  // ดึงชุดข้อสอบรวม 4 ทักษะจากแต่ละ Unit (Unit ละ 20 ข้อ = 5 ข้อ × 4 ทักษะ)
  UNITS.forEach((unit, idx) => {
    const lessonIds = new Set(unit.lessons.map((l) => l.id));
    const unitQuestions = QUESTIONS.filter((q) => lessonIds.has(q.lessonId));
    if (unitQuestions.length === 0) return;
    fullSuites.push({
      id: `unit-mock-${unit.id}`,
      mode: "full",
      tag: `Test ${idx + 3} • ${unit.level}`,
      title: `Mini-Mock ${idx + 3}: ${unit.title}`,
      subtitle: unit.descriptionTh,
      questions: unitQuestions,
      durationSec: calcBalancedSeconds(unitQuestions),
      difficulty: unit.level as ExamSuite["difficulty"],
    });
  });

  // ชุดฝึกทำมินิ แยกตามทักษะ ชุดละ 10 ข้อ (2 ชุดต่อทักษะ)
  const miniSuites: ExamSuite[] = [];
  ALL_SKILLS.forEach((skill) => {
    const pool = QUESTIONS.filter((q) => q.skill === skill);
    const meta = SKILL_META[skill];
    const part1 = pool.slice(0, 10);
    const part2 = pool.slice(10, 20);

    if (part1.length > 0) {
      miniSuites.push({
        id: `mini-${skill}-1`,
        mode: "mini",
        tag: `${meta.labelEn} • ชุดที่ 1`,
        title: `ฝึกมินิ ${meta.labelTh} (พื้นฐาน A2–A2+)`,
        subtitle: `เน้นความแม่นยำและจังหวะเวลาเฉลี่ย ${SECONDS_PER_SKILL[skill]} วิ/ข้อ`,
        questions: part1,
        durationSec: calcBalancedSeconds(part1),
        primarySkill: skill,
        difficulty: "A2+",
      });
    }
    if (part2.length > 0) {
      miniSuites.push({
        id: `mini-${skill}-2`,
        mode: "mini",
        tag: `${meta.labelEn} • ชุดที่ 2`,
        title: `ฝึกมินิ ${meta.labelTh} (เข้มข้น B1–B1+)`,
        subtitle: `โจทย์ประยุกต์ระดับสอบจริง เฉลี่ย ${SECONDS_PER_SKILL[skill]} วิ/ข้อ`,
        questions: part2,
        durationSec: calcBalancedSeconds(part2),
        primarySkill: skill,
        difficulty: "B1+",
      });
    }
  });

  return [...fullSuites, ...miniSuites];
}

export default function MiniMockPage() {
  const { state, recordMockAttempt } = useApp();

  const suites = useMemo(() => buildExamSuites(), []);
  const fullSuites = useMemo(() => suites.filter((s) => s.mode === "full"), [suites]);
  const miniSuites = useMemo(() => suites.filter((s) => s.mode === "mini"), [suites]);

  const [phase, setPhase] = useState<"hub" | "exam" | "result">("hub");
  const [selectedMode, setSelectedMode] = useState<ExamMode>("full");
  const [skillFilter, setSkillFilter] = useState<"all" | SkillType>("all");
  const [activeSuite, setActiveSuite] = useState<ExamSuite | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);

  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // ponytail: per-card badge history in localStorage (display only); move to backend column when schema supports suiteId
  const [suiteHistory, setSuiteHistory] = useState<Record<string, SuiteRecord>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SUITE_STORAGE_KEY);
      if (raw) setSuiteHistory(JSON.parse(raw));
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const [resultSummary, setResultSummary] = useState<{
    score: number;
    wrongCount: number;
    unansweredCount: number;
    totalQuestions: number;
    accuracyPct: number;
    estimatedToeic: number;
    timeSpentSec: number;
    allottedSec: number;
    breakdown: Record<SkillType, ReturnType<typeof createEmptySkillStats>[SkillType]>;
  } | null>(null);

  const submitExam = useCallback(() => {
    if (!activeSuite) return;
    stopSpeaking();

    let score = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    const breakdown = createEmptySkillStats();
    const mistakes: { questionId: string; wrongIndex: number }[] = [];
    const autoExpand: Record<string, boolean> = {};

    for (const q of activeSuite.questions) {
      breakdown[q.skill].total += 1;
      const chosen = answers[q.id];
      if (chosen === undefined) {
        unansweredCount += 1;
        mistakes.push({ questionId: q.id, wrongIndex: 0 });
        autoExpand[q.id] = true;
      } else if (chosen === q.correctIndex) {
        score += 1;
        breakdown[q.skill].correct += 1;
      } else {
        wrongCount += 1;
        mistakes.push({ questionId: q.id, wrongIndex: chosen });
        autoExpand[q.id] = true;
      }
    }

    const totalQuestions = activeSuite.questions.length;
    const accuracyPct = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    const estimatedToeic = calculateEstimatedToeic(breakdown, 0, []);
    const timeSpentSec = Math.max(1, activeSuite.durationSec - secondsLeft);

    recordMockAttempt(
      {
        score,
        totalQuestions,
        estimatedToeic,
        timeSpentSec,
        skillBreakdown: breakdown,
      },
      mistakes
    );

    setSuiteHistory((prev) => {
      const existing = prev[activeSuite.id];
      const next: Record<string, SuiteRecord> = {
        ...prev,
        [activeSuite.id]: {
          bestScore: existing ? Math.max(existing.bestScore, score) : score,
          total: totalQuestions,
          lastScore: score,
          lastToeic: estimatedToeic,
          lastTimeSec: timeSpentSec,
          attempts: (existing?.attempts || 0) + 1,
          completedAt: new Date().toISOString(),
        },
      };
      try {
        window.localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });

    setResultSummary({
      score,
      wrongCount,
      unansweredCount,
      totalQuestions,
      accuracyPct,
      estimatedToeic,
      timeSpentSec,
      allottedSec: activeSuite.durationSec,
      breakdown,
    });
    setExpandedIds(autoExpand);
    setReviewFilter(wrongCount + unansweredCount > 0 ? "all" : "correct");
    playLevelUp();
    setPhase("result");
  }, [activeSuite, answers, recordMockAttempt, secondsLeft]);

  // ตัวนับเวลาถอยหลังสำหรับทุกชุดสอบและฝึกทำมินิ
  useEffect(() => {
    if (phase !== "exam" || !activeSuite) return;
    if (secondsLeft <= 0) {
      submitExam();
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, activeSuite, secondsLeft, submitExam]);

  const startSuite = (suite: ExamSuite) => {
    playClick();
    stopSpeaking();
    setActiveSuite(suite);
    setAnswers({});
    setFlaggedIds({});
    setCurrentIdx(0);
    setSecondsLeft(suite.durationSec);
    setResultSummary(null);
    setExpandedIds({});
    setReviewFilter("all");
    setPhase("exam");
  };

  const exitToHub = (confirmIfActive = false) => {
    if (confirmIfActive && Object.keys(answers).length > 0) {
      const ok = window.confirm("ต้องการออกจากชุดสอบนี้ใช่ไหม? คำตอบที่ยังไม่ส่งจะไม่ถูกบันทึก");
      if (!ok) return;
    }
    stopSpeaking();
    setPhase("hub");
    setActiveSuite(null);
  };

  const bestToeic = useMemo(() => {
    if (state.mockAttempts.length === 0) return 0;
    return Math.max(...state.mockAttempts.map((a) => a.estimatedToeic));
  }, [state.mockAttempts]);

  const visibleSuites = useMemo(() => {
    if (selectedMode === "full") return fullSuites;
    if (skillFilter === "all") return miniSuites;
    return miniSuites.filter((s) => s.primarySkill === skillFilter);
  }, [selectedMode, skillFilter, fullSuites, miniSuites]);

  // ===== 1. หน้า Hub (สไตล์ Migii Exam: 2 การ์ดโหมดด้านบน + Grid 2 คอลัมน์ด้านล่าง) =====
  if (phase === "hub") {
    return (
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold">
              <Timer className="w-3.5 h-3.5" />
              <span>KMITL Exit Exam Simulator</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
              การสอบ (Mini-Mock)
            </h1>
            <p className="text-sm text-slate-500">
              เลือกทำข้อสอบจับเวลาเต็มชุด หรือฝึกทำมินิแยกทักษะ — คำนวณเวลาให้สมดุลต่อข้ออัตโนมัติ
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white border-2 border-slate-200 px-3.5 py-2 text-center">
              <div className="text-[10px] font-bold text-slate-400">สอบไปแล้ว</div>
              <div className="text-base font-black text-slate-800">
                {state.mockAttempts.length} ครั้ง
              </div>
            </div>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-200 px-3.5 py-2 text-center">
              <div className="text-[10px] font-bold text-[#F26522]">สูงสุด (ประมาณ)</div>
              <div className="text-base font-black text-[#C4470E]">
                {bestToeic > 0 ? `${bestToeic}/990` : "—"}
              </div>
            </div>
          </div>
        </div>

        {/* 2 Big Mode Cards (เหมือนหัวตาราง Full Test / Mini Test ใน Migii) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => {
              playClick();
              setSelectedMode("full");
            }}
            className={`text-left rounded-3xl p-5 border-2 transition-all flex items-start gap-4 ${
              selectedMode === "full"
                ? "bg-gradient-to-br from-orange-50 via-white to-amber-50 border-[#F26522] border-b-4 shadow-sm"
                : "bg-white border-slate-200 hover:border-orange-300"
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                selectedMode === "full"
                  ? "bg-[#F26522] text-white shadow-md shadow-orange-200"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              <ClipboardCheck className="w-7 h-7" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-base sm:text-lg text-slate-800">
                  แบบทดสอบจำลอง
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#C4470E] text-xs font-extrabold shrink-0">
                  {fullSuites.length} ชุด
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                ครบ 6 ทักษะ (L / R / G / V / S / W) ประเมินคะแนน TOEIC 10–990
              </p>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#F26522] pt-0.5">
                <Clock className="w-3.5 h-3.5" />
                <span>จับเวลาสมดุล ~8–16 นาที</span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              playClick();
              setSelectedMode("mini");
            }}
            className={`text-left rounded-3xl p-5 border-2 transition-all flex items-start gap-4 ${
              selectedMode === "mini"
                ? "bg-gradient-to-br from-sky-50 via-white to-emerald-50 border-[#1CB0F6] border-b-4 shadow-sm"
                : "bg-white border-slate-200 hover:border-sky-300"
            }`}
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                selectedMode === "mini"
                  ? "bg-[#1CB0F6] text-white shadow-md shadow-sky-200"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              <Target className="w-7 h-7" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-base sm:text-lg text-slate-800">
                  ฝึกทำมินิ (แยกทักษะ)
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-xs font-extrabold shrink-0">
                  {miniSuites.length} ชุด
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                เจาะจุดอ่อนทีละทักษะ ชุดละ 10 ข้อ จับเวลาจริงพร้อมเฉลยละเอียดทุกข้อ
              </p>
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-600 pt-0.5">
                <Clock className="w-3.5 h-3.5" />
                <span>จับเวลาสมดุล ~5–13 นาที</span>
              </div>
            </div>
          </button>
        </div>

        {/* Pace Legend + Mini Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedMode === "mini" ? (
              <>
                <button
                  type="button"
                  onClick={() => setSkillFilter("all")}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-all ${
                    skillFilter === "all"
                      ? "bg-slate-800 text-white border-slate-800"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  ทั้งหมด ({miniSuites.length})
                </button>
                {ALL_SKILLS.map((sk) => {
                  const meta = SKILL_META[sk];
                  const Icon = meta.icon;
                  const active = skillFilter === sk;
                  return (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => setSkillFilter(sk)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-all inline-flex items-center gap-1.5 ${
                        active
                          ? "bg-[#1CB0F6] text-white border-[#148EC8]"
                          : "bg-white text-slate-600 border-slate-200 hover:border-sky-300"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{meta.labelTh}</span>
                    </button>
                  );
                })}
              </>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-500">
                <Sparkles className="w-4 h-4 text-[#F26522]" />
                <span>
                  เกณฑ์เวลาสมดุล: ศัพท์ {SECONDS_PER_SKILL.vocab} วิ • ไวยากรณ์{" "}
                  {SECONDS_PER_SKILL.grammar} วิ • ฟัง {SECONDS_PER_SKILL.listening} วิ • อ่าน{" "}
                  {SECONDS_PER_SKILL.reading} วิ • พูด {SECONDS_PER_SKILL.speaking} วิ • เขียน{" "}
                  {SECONDS_PER_SKILL.writing} วิ/ข้อ
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 2-Column Grid of Test Cards (เหมือน Test 17 / 18, Test 15 / 16 ใน Migii) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleSuites.map((suite) => {
            const mins = Math.round(suite.durationSec / 60);
            const counts = countBySkill(suite.questions);
            const rec = suiteHistory[suite.id];
            const bestPct = rec ? Math.round((rec.bestScore / rec.total) * 100) : null;
            const PrimaryIcon = suite.primarySkill ? SKILL_META[suite.primarySkill].icon : Timer;

            return (
              <div
                key={suite.id}
                className="card-duo p-5 flex flex-col justify-between gap-4 hover:border-orange-300 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                          suite.mode === "full"
                            ? "bg-orange-100 text-[#F26522]"
                            : "bg-sky-100 text-sky-600"
                        }`}
                      >
                        <PrimaryIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] font-extrabold text-slate-400">
                          {suite.tag}
                        </div>
                        <h2 className="font-black text-base text-slate-800 truncate">
                          {suite.title}
                        </h2>
                      </div>
                    </div>

                    {rec ? (
                      <span
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-black shrink-0 border ${
                          (bestPct ?? 0) >= 70
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {rec.bestScore}/{rec.total} ({bestPct}%)
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-500 shrink-0">
                        ยังไม่ทำ
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">{suite.subtitle}</p>

                  {/* Duration • Questions + Skill Chips */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {mins} นาที • {suite.questions.length} ข้อ
                    </span>
                    {ALL_SKILLS.filter((sk) => counts[sk] > 0).map((sk) => (
                      <span
                        key={sk}
                        className={`px-2 py-1 rounded-lg border text-[11px] font-extrabold ${SKILL_META[sk].badgeCls}`}
                      >
                        {SKILL_META[sk].short}: {counts[sk]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-slate-400">
                    {rec
                      ? `ทำแล้ว ${rec.attempts} ครั้ง • ล่าสุด ${formatClock(rec.lastTimeSec)}`
                      : `เฉลี่ย ~${Math.round(suite.durationSec / suite.questions.length)} วิ/ข้อ`}
                  </div>
                  <button
                    type="button"
                    onClick={() => startSuite(suite)}
                    className={`px-4 py-2 text-xs inline-flex items-center gap-1.5 shrink-0 ${
                      suite.mode === "full" ? "btn-3d-orange" : "btn-3d-blue"
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{rec ? "ทำซ้ำ" : "เริ่มทำ"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent History from AppContext */}
        {state.mockAttempts.length > 0 && (
          <div className="card-duo p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-black text-sm text-slate-800">
                <History className="w-4 h-4 text-[#F26522]" />
                <span>ประวัติการสอบล่าสุด</span>
              </div>
              <Link
                href="/dashboard"
                className="text-xs font-extrabold text-[#F26522] hover:underline"
              >
                ดูแดชบอร์ดทั้งหมด
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {state.mockAttempts.slice(0, 3).map((att) => {
                const pct =
                  att.totalQuestions > 0
                    ? Math.round((att.score / att.totalQuestions) * 100)
                    : 0;
                return (
                  <div
                    key={att.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-xs font-black text-slate-800">
                        {att.score}/{att.totalQuestions} ข้อ ({pct}%)
                      </div>
                      <div className="text-[11px] font-bold text-slate-400">
                        ใช้เวลา {formatClock(att.timeSpentSec)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-black text-[#F26522]">
                        ~{att.estimatedToeic}
                      </div>
                      <div className="text-[10px] font-bold text-slate-400">TOEIC</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ===== 2. หน้า Result + เฉลยละเอียด =====
  if (phase === "result" && resultSummary && activeSuite) {
    const wrongList = activeSuite.questions.filter(
      (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
    );
    const unansweredList = activeSuite.questions.filter((q) => answers[q.id] === undefined);
    const correctList = activeSuite.questions.filter((q) => answers[q.id] === q.correctIndex);

    const filteredQuestions = activeSuite.questions.filter((q) => {
      const chosen = answers[q.id];
      if (reviewFilter === "wrong") return chosen !== undefined && chosen !== q.correctIndex;
      if (reviewFilter === "unanswered") return chosen === undefined;
      if (reviewFilter === "correct") return chosen === q.correctIndex;
      return true;
    });

    const activeSkills = ALL_SKILLS.filter((sk) => resultSummary.breakdown[sk].total > 0);
    const allShownExpanded =
      filteredQuestions.length > 0 && filteredQuestions.every((q) => expandedIds[q.id]);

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
                  {activeSuite.title} • Completed
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-800">
                  {activeSuite.mode === "full"
                    ? `คะแนนคาดการณ์ ${resultSummary.estimatedToeic} / 990`
                    : `ความแม่นยำ ${resultSummary.accuracyPct}% (${resultSummary.score}/${resultSummary.totalQuestions})`}
                </h1>
                <p className="text-sm text-slate-500">
                  ทำถูก {resultSummary.score}/{resultSummary.totalQuestions} ข้อ • ใช้เวลา{" "}
                  {formatClock(resultSummary.timeSpentSec)} / {formatClock(resultSummary.allottedSec)}
                  {activeSuite.mode === "mini" && ` • ประมาณ TOEIC ~${resultSummary.estimatedToeic}`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => startSuite(activeSuite)}
                className="btn-3d-white px-4 py-2.5 text-xs sm:text-sm flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>สอบชุดนี้ใหม่</span>
              </button>
              <button
                type="button"
                onClick={() => exitToHub(false)}
                className="btn-3d-orange px-4 py-2.5 text-xs sm:text-sm flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>รวมชุดสอบ</span>
              </button>
            </div>
          </div>

          {/* Mini Stat Pills */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3">
              <div className="text-lg font-black text-emerald-700">{resultSummary.score}</div>
              <div className="text-[11px] font-bold text-emerald-600">ตอบถูก</div>
            </div>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3">
              <div className="text-lg font-black text-rose-700">{resultSummary.wrongCount}</div>
              <div className="text-[11px] font-bold text-rose-600">ตอบผิด</div>
            </div>
            <div className="rounded-2xl bg-slate-100 border border-slate-200 p-3">
              <div className="text-lg font-black text-slate-700">
                {resultSummary.unansweredCount}
              </div>
              <div className="text-[11px] font-bold text-slate-500">ไม่ได้ตอบ</div>
            </div>
          </div>

          {/* Skill Breakdown Bars */}
          <div className={`grid grid-cols-1 ${activeSkills.length > 1 ? "sm:grid-cols-2" : ""} gap-3`}>
            {activeSkills.map((sk) => {
              const stat = resultSummary.breakdown[sk];
              const pct = getSkillAccuracy(stat);
              return (
                <div
                  key={sk}
                  className="rounded-2xl bg-white border border-slate-200 p-3.5 space-y-1.5"
                >
                  <div className="flex justify-between text-xs font-extrabold">
                    <span className="text-slate-700">
                      {SKILL_META[sk].labelEn} ({SKILL_META[sk].labelTh})
                    </span>
                    <span className="text-[#F26522]">
                      {pct}% ({stat.correct}/{stat.total})
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${SKILL_META[sk].barCls}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Review Filter Header */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg font-black text-slate-800">
              เฉลยละเอียด (ถูก/ผิดตรงไหน และเพราะอะไร)
            </h2>
            <button
              type="button"
              onClick={() => {
                const next: Record<string, boolean> = { ...expandedIds };
                filteredQuestions.forEach((q) => {
                  next[q.id] = !allShownExpanded;
                });
                setExpandedIds(next);
              }}
              className="text-xs font-extrabold text-[#F26522] hover:underline self-start sm:self-auto"
            >
              {allShownExpanded ? "ซ่อนเฉลยทั้งหมด" : "กางเฉลยทั้งหมด"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: `ทั้งหมด (${activeSuite.questions.length})` },
                { key: "wrong", label: `ตอบผิด (${wrongList.length})` },
                { key: "unanswered", label: `ไม่ได้ตอบ (${unansweredList.length})` },
                { key: "correct", label: `ตอบถูก (${correctList.length})` },
              ] as { key: ReviewFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setReviewFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-all ${
                  reviewFilter === tab.key
                    ? "bg-slate-800 text-white border-slate-800"
                    : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredQuestions.length === 0 ? (
            <div className="card-duo p-6 text-center text-sm font-bold text-slate-500">
              ไม่มีข้อสอบในหมวดนี้
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const globalIdx = activeSuite.questions.findIndex((item) => item.id === q.id);
              const chosen = answers[q.id];
              const isUnanswered = chosen === undefined;
              const isRight = chosen === q.correctIndex;
              const isOpen = Boolean(expandedIds[q.id]);

              return (
                <div key={q.id} className="card-duo overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="w-full p-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {isRight ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : isUnanswered ? (
                        <MinusCircle className="w-5 h-5 text-slate-400 shrink-0" />
                      ) : (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-400">
                          <span>ข้อ {globalIdx + 1}</span>
                          <span>•</span>
                          <span>Part {q.toeicPart}</span>
                          <span>•</span>
                          <span>{SKILL_META[q.skill].labelEn}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                              isRight
                                ? "bg-emerald-100 text-emerald-700"
                                : isUnanswered
                                ? "bg-slate-200 text-slate-600"
                                : "bg-rose-100 text-rose-700"
                            }`}
                          >
                            {isRight ? "ถูก" : isUnanswered ? "ข้าม" : "ผิด"}
                          </span>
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
                    <div className="px-4 pb-4 pt-3 border-t border-slate-100 space-y-3 bg-slate-50/60 text-sm">
                      {q.audioScript && (
                        <ListeningPlayer
                          script={q.audioScript}
                          defaultAccent={q.audioAccent || "en-US"}
                          canShowTranscript={true}
                          autoResetKey={`rev-${q.id}`}
                        />
                      )}

                      {q.passage && (
                        <div className="rounded-2xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                          {q.passage}
                        </div>
                      )}

                      {/* ตัวเลือกทั้งหมด พร้อมไฮไลต์ถูก/ผิด */}
                      <div className="grid grid-cols-1 gap-2">
                        {q.choices.map((choice, idx) => {
                          const isCorrectChoice = idx === q.correctIndex;
                          const isUserChoice = idx === chosen;
                          let cls = "bg-white border-slate-200 text-slate-600";
                          if (isCorrectChoice) {
                            cls = "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold";
                          } else if (isUserChoice && !isRight) {
                            cls = "bg-rose-50 border-rose-400 text-rose-900 font-bold";
                          }

                          return (
                            <div
                              key={idx}
                              className={`rounded-xl border px-3 py-2 text-xs sm:text-sm flex items-center justify-between gap-2 ${cls}`}
                            >
                              <span>
                                <strong>{CHOICE_LETTERS[idx]}.</strong> {choice}
                              </span>
                              {isCorrectChoice && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-black shrink-0">
                                  เฉลย
                                </span>
                              )}
                              {isUserChoice && !isCorrectChoice && (
                                <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-black shrink-0">
                                  ที่คุณเลือก
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* เหตุผล */}
                      <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-1">
                        <div className="text-[11px] font-black text-slate-500 uppercase">
                          เหตุผล (ทำไมต้องตอบข้อ {CHOICE_LETTERS[q.correctIndex]})
                        </div>
                        <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
                          {q.explanationTh}
                        </p>
                      </div>

                      {/* ทริค */}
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
            })
          )}
        </div>
      </div>
    );
  }

  // ===== 3. หน้าทำข้อสอบ (Exam Runner) =====
  if (!activeSuite) return null;
  const q = activeSuite.questions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / activeSuite.questions.length) * 100);
  const isFlagged = Boolean(flaggedIds[q.id]);

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="card-duo px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => exitToHub(true)}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
            aria-label="กลับหน้ารวมชุดสอบ"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-black text-slate-800 truncate">{activeSuite.title}</div>
            <div className="text-[11px] font-bold text-slate-400">
              ตอบแล้ว {answeredCount}/{activeSuite.questions.length} ข้อ ({progressPct}%)
            </div>
          </div>
        </div>

        <div
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl font-black text-sm ${
            secondsLeft <= 60
              ? "bg-rose-100 text-rose-600 animate-pulse"
              : secondsLeft <= 120
              ? "bg-amber-100 text-amber-700"
              : "bg-sky-50 text-sky-700"
          }`}
        >
          <Timer className="w-4 h-4" />
          <span>{formatClock(secondsLeft)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-[#F26522] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* พื้นที่โจทย์ */}
        <div className="lg:col-span-8 card-duo p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-orange-100 text-[#F26522] text-xs font-extrabold">
                ข้อ {currentIdx + 1} / {activeSuite.questions.length}
              </span>
              <span
                className={`px-2.5 py-1 rounded-full border text-xs font-bold ${SKILL_META[q.skill].badgeCls}`}
              >
                Part {q.toeicPart} • {SKILL_META[q.skill].labelEn}
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                setFlaggedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
              }
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1 border-2 transition-all ${
                isFlagged
                  ? "bg-amber-100 text-amber-800 border-amber-400"
                  : "bg-white text-slate-500 border-slate-200 hover:border-amber-300"
              }`}
            >
              <Flag className={`w-3.5 h-3.5 ${isFlagged ? "fill-amber-500" : ""}`} />
              <span>{isFlagged ? "ปักหมุดแล้ว" : "ปักหมุด"}</span>
            </button>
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

            {currentIdx + 1 < activeSuite.questions.length ? (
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
                ส่งข้อสอบ ({answeredCount}/{activeSuite.questions.length})
              </button>
            )}
          </div>
        </div>

        {/* กระดาษคำตอบ */}
        <aside className="lg:col-span-4 card-duo p-5 space-y-4 lg:sticky lg:top-7">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-800">กระดาษคำตอบ</h3>
            <span className="text-xs font-bold text-slate-400">
              {answeredCount}/{activeSuite.questions.length}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {activeSuite.questions.map((item, idx) => {
              const isAnswered = answers[item.id] !== undefined;
              const isCurrent = idx === currentIdx;
              const flagged = Boolean(flaggedIds[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setCurrentIdx(idx);
                  }}
                  className={`relative h-10 rounded-xl font-extrabold text-sm border-2 transition-all ${
                    isCurrent
                      ? "bg-[#F26522] text-white border-[#C4470E]"
                      : isAnswered
                      ? "bg-emerald-50 text-emerald-700 border-emerald-400"
                      : "bg-slate-50 text-slate-500 border-slate-200 hover:border-orange-300"
                  } ${flagged ? "ring-2 ring-amber-400 ring-offset-1" : ""}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-500 pt-1">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
              ตอบแล้ว
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-200" />
              ยังไม่ตอบ
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm ring-2 ring-amber-400" />
              ปักหมุด
            </span>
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
    </div>
  );
}
