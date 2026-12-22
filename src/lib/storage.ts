import type {
  AppState,
  LessonProgress,
  MistakeItem,
  MockAttempt,
  SkillStat,
  SkillType,
} from "@/types";
import { calculateEstimatedToeic } from "./scoring";
import { getSupabaseClient } from "./supabase";

const STORAGE_KEY = "kmitl_toeic_quest_v1";

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultExamDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 60);
  return d.toISOString().slice(0, 10);
}

/**
 * สถานะเริ่มต้นของแอปสำหรับผู้ใช้แบบ Guest (เข้าเล่นได้ทันทีโดยไม่ต้องล็อกอิน)
 */
export const DEFAULT_APP_STATE: AppState = {
  profile: {
    id: "guest-local",
    displayName: "KMITL Guest",
    isGuest: true,
    targetScore: 500,
    totalXp: 0,
    weeklyXp: 0,
    streakDays: 1,
    hearts: 5,
    lastActiveDate: getTodayDateString(),
    examDate: getDefaultExamDateString(),
    dailyGoalQuestions: 15,
    dailyQuestionsDone: 0,
    dailyProgressDate: getTodayDateString(),
    onboardingCompleted: false,
  },
  completedLessons: {},
  skillStats: {
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  },
  mistakes: [],
  knownFlashcards: [],
  mockAttempts: [],
};

/**
 * สร้างสำเนาใหม่ของ DEFAULT_APP_STATE เพื่อป้องกันการแก้ไขอ็อบเจกต์ต้นฉบับโดยไม่ได้ตั้งใจ
 */
function createFreshDefaultState(): AppState {
  return {
    profile: {
      ...DEFAULT_APP_STATE.profile,
      lastActiveDate: getTodayDateString(),
    },
    completedLessons: {},
    skillStats: {
      vocab: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
    },
    mistakes: [],
    knownFlashcards: [],
    mockAttempts: [],
  };
}

/**
 * โหลดข้อมูลการเรียนจาก LocalStorage (ปลอดภัยต่อ SSR บน Next.js)
 */
export function loadLocalState(): AppState {
  const fallback = createFreshDefaultState();

  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }

    const parsed = JSON.parse(raw) as Partial<AppState>;
    const today = getTodayDateString();
    const savedProgressDate = parsed.profile?.dailyProgressDate ?? today;

    return {
      profile: {
        ...fallback.profile,
        ...(parsed.profile ?? {}),
        dailyQuestionsDone:
          savedProgressDate === today
            ? parsed.profile?.dailyQuestionsDone ?? 0
            : 0,
        dailyProgressDate: today,
      },
      completedLessons: parsed.completedLessons ?? {},
      skillStats: {
        vocab: parsed.skillStats?.vocab ?? { correct: 0, total: 0 },
        grammar: parsed.skillStats?.grammar ?? { correct: 0, total: 0 },
        reading: parsed.skillStats?.reading ?? { correct: 0, total: 0 },
        listening: parsed.skillStats?.listening ?? { correct: 0, total: 0 },
      },
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      knownFlashcards: Array.isArray(parsed.knownFlashcards)
        ? parsed.knownFlashcards
        : [],
      mockAttempts: Array.isArray(parsed.mockAttempts)
        ? parsed.mockAttempts
        : [],
      placementResult: parsed.placementResult,
    };
  } catch {
    return fallback;
  }
}

/**
 * บันทึกข้อมูลการเรียนลง LocalStorage (ปลอดภัยต่อ SSR)
 */
export function saveLocalState(state: AppState): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ละเว้นกรณีพื้นที่ LocalStorage เต็มหรืออยู่ในโหมด Private ที่จำกัดสิทธิ์
  }
}

/**
 * ดึงข้อมูลการเรียนของผู้ใช้จากฐานข้อมูล Supabase (ทั้ง 5 ตาราง)
 * คืนค่า null หากยังไม่ได้ตั้งค่า Supabase หรือยังไม่มีข้อมูลบน Cloud
 */
export async function loadCloudState(
  userId: string
): Promise<Partial<AppState> | null> {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) {
    return null;
  }

  try {
    const [profileRes, lessonsRes, statsRes, mistakesRes, mocksRes] =
      await Promise.all([
        supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
        supabase.from("lesson_progress").select("*").eq("user_id", userId),
        supabase.from("skill_stats").select("*").eq("user_id", userId),
        supabase.from("mistakes").select("*").eq("user_id", userId),
        supabase
          .from("mock_attempts")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false }),
      ]);

    const profileRow = profileRes.data;

    // แปลง lesson_progress จาก Array เป็น Record<lessonId, LessonProgress>
    const completedLessons: Record<string, LessonProgress> = {};
    for (const row of lessonsRes.data ?? []) {
      completedLessons[row.lesson_id] = {
        lessonId: row.lesson_id,
        bestScore: row.best_score ?? 0,
        stars: (row.stars ?? 0) as 0 | 1 | 2 | 3,
        completedAt: row.completed_at ?? new Date().toISOString(),
      };
    }

    // แปลง skill_stats ครบทั้ง 4 ทักษะ
    const skillStats: Record<SkillType, SkillStat> = {
      vocab: { correct: 0, total: 0 },
      grammar: { correct: 0, total: 0 },
      reading: { correct: 0, total: 0 },
      listening: { correct: 0, total: 0 },
    };
    for (const row of statsRes.data ?? []) {
      const skill = row.skill as SkillType;
      if (skill in skillStats) {
        skillStats[skill] = {
          correct: row.correct ?? 0,
          total: row.total ?? 0,
        };
      }
    }

    // แปลงรายการข้อที่ตอบผิด (Mistake Bank)
    const mistakes: MistakeItem[] = (mistakesRes.data ?? []).map((row) => ({
      id: row.id,
      questionId: row.question_id,
      wrongIndex: row.wrong_index ?? 0,
      resolved: Boolean(row.resolved),
      createdAt: row.created_at ?? new Date().toISOString(),
    }));

    // แปลงประวัติการทำ Mock Test
    const mockAttempts: MockAttempt[] = (mocksRes.data ?? []).map((row) => ({
      id: row.id,
      score: row.score ?? 0,
      totalQuestions: row.total_questions ?? 10,
      estimatedToeic: row.estimated_toeic ?? 350,
      timeSpentSec: row.time_spent_sec ?? 0,
      skillBreakdown: row.skill_breakdown ?? {
        vocab: { correct: 0, total: 0 },
        grammar: { correct: 0, total: 0 },
        reading: { correct: 0, total: 0 },
        listening: { correct: 0, total: 0 },
      },
      createdAt: row.created_at ?? new Date().toISOString(),
    }));

    if (
      !profileRow &&
      Object.keys(completedLessons).length === 0 &&
      mistakes.length === 0 &&
      mockAttempts.length === 0
    ) {
      return null;
    }

    const result: Partial<AppState> = {
      completedLessons,
      skillStats,
      mistakes,
      knownFlashcards: Array.isArray(profileRow?.known_flashcards)
        ? profileRow.known_flashcards
        : [],
      mockAttempts,
    };

    if (profileRow) {
      const today = getTodayDateString();
      const cloudProgressDate = profileRow.daily_progress_date ?? today;
      result.profile = {
        id: profileRow.id,
        displayName: profileRow.display_name ?? "KMITL Learner",
        avatarUrl: profileRow.avatar_url ?? undefined,
        email: profileRow.email ?? undefined,
        isGuest: false,
        targetScore: profileRow.target_score ?? 500,
        totalXp: profileRow.total_xp ?? 0,
        weeklyXp: profileRow.weekly_xp ?? 0,
        streakDays: profileRow.streak_days ?? 1,
        hearts: profileRow.hearts ?? 5,
        lastActiveDate: profileRow.last_active_date ?? today,
        examDate: profileRow.exam_date ?? getDefaultExamDateString(),
        dailyGoalQuestions: profileRow.daily_goal_questions ?? 15,
        dailyQuestionsDone:
          cloudProgressDate === today
            ? profileRow.daily_questions_done ?? 0
            : 0,
        dailyProgressDate: today,
        onboardingCompleted: Boolean(profileRow.onboarding_completed),
      };
    }

    return result;
  } catch (error) {
    console.warn("[loadCloudState] ไม่สามารถโหลดข้อมูลจาก Supabase:", error);
    return null;
  }
}

/**
 * ซิงก์ข้อมูลการเรียนทั้งหมดขึ้น Supabase (Upsert ทั้ง 5 ตาราง)
 * หากยังไม่ได้ตั้งค่า Supabase ฟังก์ชันจะจบการทำงานอย่างเงียบ ๆ โดยไม่เกิด Error
 */
export async function syncStateToCloud(
  state: AppState,
  userId: string
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) {
    return;
  }

  try {
    const estimatedToeic = calculateEstimatedToeic(
      state.skillStats,
      Object.keys(state.completedLessons).length,
      state.mockAttempts
    );

    // 1. อัปเดตตาราง profiles (รองรับทั้ง schema v2 และ fallback v1 หากยังไม่ได้รัน ALTER TABLE)
    const baseProfilePayload = {
      id: userId,
      display_name: state.profile.displayName,
      avatar_url: state.profile.avatarUrl ?? null,
      email: state.profile.email ?? null,
      target_score: state.profile.targetScore,
      total_xp: state.profile.totalXp,
      weekly_xp: state.profile.weeklyXp,
      streak_days: state.profile.streakDays,
      hearts: state.profile.hearts,
      estimated_toeic: estimatedToeic,
      known_flashcards: state.knownFlashcards,
      last_active_date: state.profile.lastActiveDate,
      updated_at: new Date().toISOString(),
    };

    const { error: v2Err } = await supabase.from("profiles").upsert(
      {
        ...baseProfilePayload,
        exam_date: state.profile.examDate ?? null,
        daily_goal_questions: state.profile.dailyGoalQuestions,
        daily_questions_done: state.profile.dailyQuestionsDone,
        daily_progress_date: state.profile.dailyProgressDate,
        onboarding_completed: state.profile.onboardingCompleted,
      },
      { onConflict: "id" }
    );

    if (v2Err) {
      await supabase
        .from("profiles")
        .upsert(baseProfilePayload, { onConflict: "id" });
    }

    // 2. อัปเดตตาราง lesson_progress
    const lessonRows = Object.values(state.completedLessons).map((item) => ({
      user_id: userId,
      lesson_id: item.lessonId,
      best_score: item.bestScore,
      stars: item.stars,
      completed_at: item.completedAt,
    }));
    if (lessonRows.length > 0) {
      await supabase
        .from("lesson_progress")
        .upsert(lessonRows, { onConflict: "user_id,lesson_id" });
    }

    // 3. อัปเดตตาราง skill_stats
    const skillRows = (
      Object.entries(state.skillStats) as [SkillType, SkillStat][]
    ).map(([skill, stat]) => ({
      user_id: userId,
      skill,
      correct: stat.correct,
      total: stat.total,
      updated_at: new Date().toISOString(),
    }));
    if (skillRows.length > 0) {
      await supabase
        .from("skill_stats")
        .upsert(skillRows, { onConflict: "user_id,skill" });
    }

    // 4. อัปเดตตาราง mistakes
    const mistakeRows = state.mistakes.map((m) => ({
      id: m.id,
      user_id: userId,
      question_id: m.questionId,
      wrong_index: m.wrongIndex,
      resolved: m.resolved,
      created_at: m.createdAt,
    }));
    if (mistakeRows.length > 0) {
      await supabase
        .from("mistakes")
        .upsert(mistakeRows, { onConflict: "user_id,id" });
    }

    // 5. อัปเดตตาราง mock_attempts
    const mockRows = state.mockAttempts.map((attempt) => ({
      id: attempt.id,
      user_id: userId,
      score: attempt.score,
      total_questions: attempt.totalQuestions,
      estimated_toeic: attempt.estimatedToeic,
      time_spent_sec: attempt.timeSpentSec,
      skill_breakdown: attempt.skillBreakdown,
      created_at: attempt.createdAt,
    }));
    if (mockRows.length > 0) {
      await supabase
        .from("mock_attempts")
        .upsert(mockRows, { onConflict: "user_id,id" });
    }
  } catch (error) {
    console.warn("[syncStateToCloud] ซิงก์ข้อมูลขึ้น Supabase ไม่สำเร็จ:", error);
  }
}

/**
 * รวมข้อมูลที่ผู้ใช้เล่นไว้ในโหมด Guest เข้ากับบัญชี Cloud ที่ล็อกอินเข้ามา
 * เพื่อให้ XP, ดาวบทเรียน, สถิติทักษะ, ข้อผิดพลาด และ Mock Test ไม่สูญหายเมื่อล็อกอิน!
 */
export function mergeGuestIntoCloud(
  guestState: AppState,
  cloudState: Partial<AppState> | null,
  user: { id: string; email?: string; displayName: string; avatarUrl?: string }
): AppState {
  const cloudProfile = cloudState?.profile;
  const shouldMergeGuestXp = guestState.profile.isGuest;

  // 1. รวม XP และข้อมูลโปรไฟล์
  const totalXp =
    (cloudProfile?.totalXp ?? 0) +
    (shouldMergeGuestXp ? guestState.profile.totalXp : 0);
  const weeklyXp =
    (cloudProfile?.weeklyXp ?? 0) +
    (shouldMergeGuestXp ? guestState.profile.weeklyXp : 0);

  // 2. รวมบทเรียนที่จบแล้ว (เก็บคะแนนและจำนวนดาวที่สูงกว่า)
  const completedLessons: Record<string, LessonProgress> = {
    ...(cloudState?.completedLessons ?? {}),
  };
  for (const [lessonId, guestLesson] of Object.entries(
    guestState.completedLessons
  )) {
    const existing = completedLessons[lessonId];
    if (!existing) {
      completedLessons[lessonId] = guestLesson;
    } else {
      completedLessons[lessonId] = {
        lessonId,
        bestScore: Math.max(existing.bestScore, guestLesson.bestScore),
        stars: Math.max(existing.stars, guestLesson.stars) as 0 | 1 | 2 | 3,
        completedAt:
          guestLesson.completedAt > existing.completedAt
            ? guestLesson.completedAt
            : existing.completedAt,
      };
    }
  }

  // 3. รวมสถิติ 4 ทักษะ
  const skills: SkillType[] = ["vocab", "grammar", "reading", "listening"];
  const skillStats = {} as Record<SkillType, SkillStat>;
  for (const skill of skills) {
    const cloudStat = cloudState?.skillStats?.[skill] ?? {
      correct: 0,
      total: 0,
    };
    const guestStat = shouldMergeGuestXp
      ? guestState.skillStats[skill] ?? { correct: 0, total: 0 }
      : { correct: 0, total: 0 };

    skillStats[skill] = {
      correct: cloudStat.correct + guestStat.correct,
      total: cloudStat.total + guestStat.total,
    };
  }

  // 4. รวม Mistake Bank (ตัดตัวซ้ำตาม id และคงสถานะ resolved หากแก้ถูกแล้ว)
  const mistakeMap = new Map<string, MistakeItem>();
  for (const m of cloudState?.mistakes ?? []) {
    mistakeMap.set(m.id, m);
  }
  for (const m of guestState.mistakes) {
    const existing = mistakeMap.get(m.id);
    if (!existing) {
      mistakeMap.set(m.id, m);
    } else {
      mistakeMap.set(m.id, {
        ...existing,
        resolved: existing.resolved || m.resolved,
      });
    }
  }

  // 5. รวมคำศัพท์ Flashcards ที่จำได้แล้ว (ไม่ซ้ำกัน)
  const knownFlashcards = Array.from(
    new Set([
      ...(cloudState?.knownFlashcards ?? []),
      ...guestState.knownFlashcards,
    ])
  );

  // 6. รวมประวัติ Mini Mock Test (ไม่ซ้ำกัน และเรียงจากล่าสุดไปเก่าสุด)
  const mockMap = new Map<string, MockAttempt>();
  for (const attempt of cloudState?.mockAttempts ?? []) {
    mockMap.set(attempt.id, attempt);
  }
  for (const attempt of guestState.mockAttempts) {
    if (!mockMap.has(attempt.id)) {
      mockMap.set(attempt.id, attempt);
    }
  }
  const mockAttempts = Array.from(mockMap.values()).sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return {
    profile: {
      id: user.id,
      displayName: user.displayName || cloudProfile?.displayName || "KMITL Learner",
      avatarUrl: user.avatarUrl ?? cloudProfile?.avatarUrl,
      email: user.email ?? cloudProfile?.email,
      isGuest: false,
      targetScore:
        cloudProfile?.targetScore ?? guestState.profile.targetScore ?? 500,
      totalXp,
      weeklyXp,
      streakDays: Math.max(
        cloudProfile?.streakDays ?? 1,
        guestState.profile.streakDays ?? 1
      ),
      hearts: Math.max(
        cloudProfile?.hearts ?? 5,
        guestState.profile.hearts ?? 5
      ),
      lastActiveDate: getTodayDateString(),
      examDate:
        cloudProfile?.examDate ??
        guestState.profile.examDate ??
        getDefaultExamDateString(),
      dailyGoalQuestions:
        cloudProfile?.dailyGoalQuestions ??
        guestState.profile.dailyGoalQuestions ??
        15,
      dailyQuestionsDone: Math.max(
        cloudProfile?.dailyQuestionsDone ?? 0,
        guestState.profile.dailyQuestionsDone ?? 0
      ),
      dailyProgressDate: getTodayDateString(),
      onboardingCompleted: Boolean(
        cloudProfile?.onboardingCompleted ||
          guestState.profile.onboardingCompleted
      ),
    },
    completedLessons,
    skillStats,
    mistakes: Array.from(mistakeMap.values()),
    knownFlashcards,
    mockAttempts,
    placementResult: guestState.placementResult,
  };
}
