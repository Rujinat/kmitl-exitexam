"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { AppState, MockAttempt, PlacementResult, SkillStat, SkillType } from "@/types";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { calculateStars } from "@/lib/scoring";
import {
  DEFAULT_APP_STATE,
  loadLocalState,
  saveLocalState,
  loadCloudState,
  syncStateToCloud,
  mergeGuestIntoCloud,
} from "@/lib/storage";

interface AppContextValue {
  state: AppState;
  hydrated: boolean;
  authLoading: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  completeLesson: (
    lessonId: string,
    scorePercent: number,
    xpEarned: number,
    skillResults: Record<SkillType, SkillStat>,
    newMistakes: { questionId: string; wrongIndex: number }[]
  ) => void;
  recordMockAttempt: (
    attempt: Omit<MockAttempt, "id" | "createdAt">,
    newMistakes: { questionId: string; wrongIndex: number }[]
  ) => void;
  resolveMistake: (questionId: string) => void;
  toggleKnownFlashcard: (flashcardId: string) => void;
  setTargetScore: (score: number) => void;
  updateStudyPlan: (plan: {
    examDate?: string;
    targetScore?: number;
    dailyGoalQuestions?: number;
  }) => void;
  completePlacementTest: (
    result: PlacementResult,
    newMistakes: { questionId: string; wrongIndex: number }[]
  ) => void;
  skipOnboarding: () => void;
  setGuestName: (name: string) => void;
  refillHearts: () => void;
  loseHeart: () => void;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

/** คืนวันที่ปัจจุบันรูปแบบ YYYY-MM-DD สำหรับคำนวณ Streak */
function getTodayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

/** อัปเดต Streak เมื่อผู้ใช้ทำกิจกรรมวันนี้ */
function computeNextStreak(lastActiveDate: string, currentStreak: number): number {
  const today = getTodayStr();
  if (lastActiveDate === today) return Math.max(1, currentStreak);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (lastActiveDate === yesterday) return currentStreak + 1;
  return 1;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_APP_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const stateRef = useRef<AppState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // 1) โหลดข้อมูลจาก LocalStorage ตอนเปิดเว็บ
  useEffect(() => {
    const local = loadLocalState();
    setState(local);
    stateRef.current = local;
    setHydrated(true);
  }, []);

  // 2) บันทึกลง LocalStorage (และซิงก์ขึ้น Cloud หากล็อกอินแล้ว) ทุกครั้งที่ state เปลี่ยน
  const persistState = useCallback((next: AppState) => {
    saveLocalState(next);
    if (!next.profile.isGuest && isSupabaseConfigured()) {
      void syncStateToCloud(next, next.profile.id);
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: AppState) => AppState) => {
      setState((prev) => {
        const next = updater(prev);
        stateRef.current = next;
        persistState(next);
        return next;
      });
    },
    [persistState]
  );

  // 3) เชื่อมต่อ Supabase Auth และโอน Guest XP เข้าบัญชีอัตโนมัติเมื่อล็อกอิน
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let isMounted = true;

    const handleUserSession = async (user: {
      id: string;
      email?: string;
      user_metadata?: Record<string, unknown>;
    }) => {
      setAuthLoading(true);
      try {
        const displayName =
          (user.user_metadata?.full_name as string) ||
          (user.user_metadata?.name as string) ||
          (user.user_metadata?.display_name as string) ||
          user.email?.split("@")[0] ||
          "KMITL Learner";
        const avatarUrl = (user.user_metadata?.avatar_url as string) || undefined;

        const cloudState = await loadCloudState(user.id);
        const currentLocal = stateRef.current;

        const merged = mergeGuestIntoCloud(currentLocal, cloudState, {
          id: user.id,
          email: user.email,
          displayName,
          avatarUrl,
        });

        if (isMounted) {
          setState(merged);
          stateRef.current = merged;
          saveLocalState(merged);
          await syncStateToCloud(merged, user.id);
        }
      } catch (err) {
        console.error("Failed to sync user session:", err);
      } finally {
        if (isMounted) setAuthLoading(false);
      }
    };

    // ตรวจสอบ session ปัจจุบัน
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user && isMounted) {
        void handleUserSession(data.session.user);
      }
    });

    // ฟัง event เมื่อ Login / Logout
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user && isMounted) {
        void handleUserSession(session.user);
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // --- Helper Actions ---

  const completeLesson = useCallback(
    (
      lessonId: string,
      scorePercent: number,
      xpEarned: number,
      skillResults: Record<SkillType, SkillStat>,
      newMistakes: { questionId: string; wrongIndex: number }[]
    ) => {
      updateState((prev) => {
        const stars = calculateStars(scorePercent);
        const prevLesson = prev.completedLessons[lessonId];
        const bestScore = prevLesson ? Math.max(prevLesson.bestScore, scorePercent) : scorePercent;
        const bestStars = prevLesson ? (Math.max(prevLesson.stars, stars) as 0 | 1 | 2 | 3) : stars;

        // รวมสถิติ 4 ทักษะ
        const nextSkills: Record<SkillType, SkillStat> = {
          vocab: {
            correct: prev.skillStats.vocab.correct + (skillResults.vocab?.correct || 0),
            total: prev.skillStats.vocab.total + (skillResults.vocab?.total || 0),
          },
          grammar: {
            correct: prev.skillStats.grammar.correct + (skillResults.grammar?.correct || 0),
            total: prev.skillStats.grammar.total + (skillResults.grammar?.total || 0),
          },
          reading: {
            correct: prev.skillStats.reading.correct + (skillResults.reading?.correct || 0),
            total: prev.skillStats.reading.total + (skillResults.reading?.total || 0),
          },
          listening: {
            correct: prev.skillStats.listening.correct + (skillResults.listening?.correct || 0),
            total: prev.skillStats.listening.total + (skillResults.listening?.total || 0),
          },
        };

        // อัปเดตคลังข้อผิดพลาด (Mistake Vault)
        const now = new Date().toISOString();
        const mistakeMap = new Map(prev.mistakes.map((m) => [m.questionId, m]));
        for (const nm of newMistakes) {
          mistakeMap.set(nm.questionId, {
            id: `m-${nm.questionId}`,
            questionId: nm.questionId,
            wrongIndex: nm.wrongIndex,
            resolved: false,
            createdAt: now,
          });
        }

        const today = getTodayStr();
        const questionsCount =
          (skillResults.vocab?.total || 0) +
          (skillResults.grammar?.total || 0) +
          (skillResults.reading?.total || 0) +
          (skillResults.listening?.total || 0);
        const prevDailyDone =
          prev.profile.dailyProgressDate === today
            ? prev.profile.dailyQuestionsDone
            : 0;

        return {
          ...prev,
          profile: {
            ...prev.profile,
            totalXp: prev.profile.totalXp + xpEarned,
            weeklyXp: prev.profile.weeklyXp + xpEarned,
            streakDays: computeNextStreak(prev.profile.lastActiveDate, prev.profile.streakDays),
            lastActiveDate: today,
            dailyQuestionsDone: prevDailyDone + questionsCount,
            dailyProgressDate: today,
          },
          completedLessons: {
            ...prev.completedLessons,
            [lessonId]: {
              lessonId,
              bestScore,
              stars: bestStars,
              completedAt: now,
            },
          },
          skillStats: nextSkills,
          mistakes: Array.from(mistakeMap.values()),
        };
      });
    },
    [updateState]
  );

  const recordMockAttempt = useCallback(
    (
      attempt: Omit<MockAttempt, "id" | "createdAt">,
      newMistakes: { questionId: string; wrongIndex: number }[]
    ) => {
      updateState((prev) => {
        const now = new Date().toISOString();
        const fullAttempt: MockAttempt = {
          ...attempt,
          id: `mock-${Date.now()}`,
          createdAt: now,
        };

        // อัปเดตสถิติ 4 ทักษะจากข้อสอบ Mini-Mock
        const nextSkills: Record<SkillType, SkillStat> = {
          vocab: {
            correct: prev.skillStats.vocab.correct + (attempt.skillBreakdown.vocab?.correct || 0),
            total: prev.skillStats.vocab.total + (attempt.skillBreakdown.vocab?.total || 0),
          },
          grammar: {
            correct: prev.skillStats.grammar.correct + (attempt.skillBreakdown.grammar?.correct || 0),
            total: prev.skillStats.grammar.total + (attempt.skillBreakdown.grammar?.total || 0),
          },
          reading: {
            correct: prev.skillStats.reading.correct + (attempt.skillBreakdown.reading?.correct || 0),
            total: prev.skillStats.reading.total + (attempt.skillBreakdown.reading?.total || 0),
          },
          listening: {
            correct: prev.skillStats.listening.correct + (attempt.skillBreakdown.listening?.correct || 0),
            total: prev.skillStats.listening.total + (attempt.skillBreakdown.listening?.total || 0),
          },
        };

        const mistakeMap = new Map(prev.mistakes.map((m) => [m.questionId, m]));
        for (const nm of newMistakes) {
          mistakeMap.set(nm.questionId, {
            id: `m-${nm.questionId}`,
            questionId: nm.questionId,
            wrongIndex: nm.wrongIndex,
            resolved: false,
            createdAt: now,
          });
        }

        const mockXp = Math.max(40, attempt.score * 10);
        const today = getTodayStr();
        const prevDailyDone =
          prev.profile.dailyProgressDate === today
            ? prev.profile.dailyQuestionsDone
            : 0;

        return {
          ...prev,
          profile: {
            ...prev.profile,
            totalXp: prev.profile.totalXp + mockXp,
            weeklyXp: prev.profile.weeklyXp + mockXp,
            streakDays: computeNextStreak(prev.profile.lastActiveDate, prev.profile.streakDays),
            lastActiveDate: today,
            dailyQuestionsDone: prevDailyDone + attempt.totalQuestions,
            dailyProgressDate: today,
          },
          skillStats: nextSkills,
          mistakes: Array.from(mistakeMap.values()),
          mockAttempts: [fullAttempt, ...prev.mockAttempts],
        };
      });
    },
    [updateState]
  );

  const resolveMistake = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.mistakes.find((m) => m.questionId === questionId && !m.resolved);
        if (!exists) return prev;
        return {
          ...prev,
          profile: {
            ...prev.profile,
            totalXp: prev.profile.totalXp + 10,
            weeklyXp: prev.profile.weeklyXp + 10,
            streakDays: computeNextStreak(prev.profile.lastActiveDate, prev.profile.streakDays),
            lastActiveDate: getTodayStr(),
          },
          mistakes: prev.mistakes.map((m) =>
            m.questionId === questionId ? { ...m, resolved: true } : m
          ),
        };
      });
    },
    [updateState]
  );

  const toggleKnownFlashcard = useCallback(
    (flashcardId: string) => {
      updateState((prev) => {
        const isKnown = prev.knownFlashcards.includes(flashcardId);
        const nextKnown = isKnown
          ? prev.knownFlashcards.filter((id) => id !== flashcardId)
          : [...prev.knownFlashcards, flashcardId];
        return {
          ...prev,
          knownFlashcards: nextKnown,
          profile: isKnown
            ? prev.profile
            : {
                ...prev.profile,
                totalXp: prev.profile.totalXp + 2,
                weeklyXp: prev.profile.weeklyXp + 2,
              },
        };
      });
    },
    [updateState]
  );

  const setTargetScore = useCallback(
    (score: number) => {
      updateState((prev) => ({
        ...prev,
        profile: { ...prev.profile, targetScore: score },
      }));
    },
    [updateState]
  );

  const updateStudyPlan = useCallback(
    (plan: { examDate?: string; targetScore?: number; dailyGoalQuestions?: number }) => {
      updateState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          examDate: plan.examDate !== undefined ? plan.examDate : prev.profile.examDate,
          targetScore: plan.targetScore !== undefined ? plan.targetScore : prev.profile.targetScore,
          dailyGoalQuestions:
            plan.dailyGoalQuestions !== undefined
              ? plan.dailyGoalQuestions
              : prev.profile.dailyGoalQuestions,
        },
      }));
    },
    [updateState]
  );

  const completePlacementTest = useCallback(
    (
      result: PlacementResult,
      newMistakes: { questionId: string; wrongIndex: number }[]
    ) => {
      updateState((prev) => {
        const today = getTodayStr();
        const now = new Date().toISOString();
        const nextSkills: Record<SkillType, SkillStat> = {
          vocab: {
            correct: prev.skillStats.vocab.correct + (result.skillStats.vocab?.correct || 0),
            total: prev.skillStats.vocab.total + (result.skillStats.vocab?.total || 0),
          },
          grammar: {
            correct: prev.skillStats.grammar.correct + (result.skillStats.grammar?.correct || 0),
            total: prev.skillStats.grammar.total + (result.skillStats.grammar?.total || 0),
          },
          reading: {
            correct: prev.skillStats.reading.correct + (result.skillStats.reading?.correct || 0),
            total: prev.skillStats.reading.total + (result.skillStats.reading?.total || 0),
          },
          listening: {
            correct: prev.skillStats.listening.correct + (result.skillStats.listening?.correct || 0),
            total: prev.skillStats.listening.total + (result.skillStats.listening?.total || 0),
          },
        };

        const mistakeMap = new Map(prev.mistakes.map((m) => [m.questionId, m]));
        for (const nm of newMistakes) {
          mistakeMap.set(nm.questionId, {
            id: `m-${nm.questionId}`,
            questionId: nm.questionId,
            wrongIndex: nm.wrongIndex,
            resolved: false,
            createdAt: now,
          });
        }

        const prevDailyDone =
          prev.profile.dailyProgressDate === today
            ? prev.profile.dailyQuestionsDone
            : 0;
        const placementXp = 50 + result.score * 5;

        return {
          ...prev,
          profile: {
            ...prev.profile,
            onboardingCompleted: true,
            totalXp: prev.profile.totalXp + placementXp,
            weeklyXp: prev.profile.weeklyXp + placementXp,
            streakDays: computeNextStreak(prev.profile.lastActiveDate, prev.profile.streakDays),
            lastActiveDate: today,
            dailyQuestionsDone: prevDailyDone + result.total,
            dailyProgressDate: today,
          },
          skillStats: nextSkills,
          mistakes: Array.from(mistakeMap.values()),
          placementResult: result,
        };
      });
    },
    [updateState]
  );

  const skipOnboarding = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      profile: { ...prev.profile, onboardingCompleted: true },
    }));
  }, [updateState]);

  const setGuestName = useCallback(
    (name: string) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      updateState((prev) => ({
        ...prev,
        profile: { ...prev.profile, displayName: trimmed },
      }));
    },
    [updateState]
  );

  const refillHearts = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      profile: { ...prev.profile, hearts: 5 },
    }));
  }, [updateState]);

  const loseHeart = useCallback(() => {
    updateState((prev) => ({
      ...prev,
      profile: { ...prev.profile, hearts: Math.max(0, prev.profile.hearts - 1) },
    }));
  }, [updateState]);

  // --- Auth Methods ---

  const signInWithGoogle = useCallback(async (): Promise<{ error?: string }> => {
    if (!isSupabaseConfigured()) {
      return { error: "ยังไม่ได้ตั้งค่า Supabase ใน .env.local (สามารถใช้งานโหมด Guest Demo ได้เลย)" };
    }
    const supabase = getSupabaseClient();
    if (!supabase) return { error: "ไม่สามารถเชื่อมต่อ Supabase ได้" };

    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: typeof window !== "undefined" ? `${window.location.origin}/` : undefined,
      },
    });
    setAuthLoading(false);
    if (error) return { error: error.message };
    return {};
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string): Promise<{ error?: string }> => {
    if (!isSupabaseConfigured()) {
      return { error: "ยังไม่ได้ตั้งค่า Supabase ใน .env.local" };
    }
    const supabase = getSupabaseClient();
    if (!supabase) return { error: "ไม่สามารถเชื่อมต่อ Supabase ได้" };

    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthLoading(false);
    if (error) return { error: error.message };
    setIsAuthModalOpen(false);
    return {};
  }, []);

  const signUpWithEmail = useCallback(
    async (email: string, password: string, displayName: string): Promise<{ error?: string }> => {
      if (!isSupabaseConfigured()) {
        return { error: "ยังไม่ได้ตั้งค่า Supabase ใน .env.local" };
      }
      const supabase = getSupabaseClient();
      if (!supabase) return { error: "ไม่สามารถเชื่อมต่อ Supabase ได้" };

      setAuthLoading(true);
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: displayName, display_name: displayName },
        },
      });
      setAuthLoading(false);
      if (error) return { error: error.message };
      setIsAuthModalOpen(false);
      return {};
    },
    []
  );

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    const freshGuest: AppState = {
      ...DEFAULT_APP_STATE,
      profile: {
        ...DEFAULT_APP_STATE.profile,
        id: `guest-${Date.now()}`,
      },
    };
    setState(freshGuest);
    stateRef.current = freshGuest;
    saveLocalState(freshGuest);
    setIsAuthModalOpen(false);
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        hydrated,
        authLoading,
        isAuthModalOpen,
        openAuthModal: () => setIsAuthModalOpen(true),
        closeAuthModal: () => setIsAuthModalOpen(false),
        completeLesson,
        recordMockAttempt,
        resolveMistake,
        toggleKnownFlashcard,
        setTargetScore,
        updateStudyPlan,
        completePlacementTest,
        skipOnboarding,
        setGuestName,
        refillHearts,
        loseHeart,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        signOut,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside <AppProvider>");
  }
  return ctx;
}
