export type SkillType = "vocab" | "grammar" | "reading" | "listening";
export type CefrLevel = "A2" | "A2+" | "B1" | "B1+";

export interface Question {
  id: string;
  lessonId: string;
  skill: SkillType;
  toeicPart: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  prompt: string;
  passage?: string;
  audioScript?: string;
  audioAccent?: "en-US" | "en-GB";
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationTh: string;
  tipTh: string;
}

export interface Lesson {
  id: string;
  unitId: number;
  order: number;
  title: string;
  subtitleTh: string;
  skill: SkillType;
  xpReward: number;
  icon: string;
}

export interface Unit {
  id: number;
  level: CefrLevel;
  title: string;
  descriptionTh: string;
  accentColor: string;
  lessons: Lesson[];
}

export interface Flashcard {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaningTh: string;
  exampleEn: string;
  exampleTh: string;
  level: CefrLevel;
  category: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  avatarUrl?: string;
  email?: string;
  isGuest: boolean;
  targetScore: number;
  totalXp: number;
  weeklyXp: number;
  streakDays: number;
  hearts: number;
  lastActiveDate: string;
}

export interface LessonProgress {
  lessonId: string;
  bestScore: number; // 0-100
  stars: 0 | 1 | 2 | 3;
  completedAt: string;
}

export interface SkillStat {
  correct: number;
  total: number;
}

export interface MistakeItem {
  id: string;
  questionId: string;
  wrongIndex: number;
  resolved: boolean;
  createdAt: string;
}

export interface MockAttempt {
  id: string;
  score: number;
  totalQuestions: number;
  estimatedToeic: number;
  timeSpentSec: number;
  skillBreakdown: Record<SkillType, SkillStat>;
  createdAt: string;
}

export interface LeaderboardEntry {
  id: string;
  displayName: string;
  avatarUrl?: string;
  xp: number;
  streakDays: number;
  estimatedToeic: number;
  isCurrentUser?: boolean;
  isGuestPreview?: boolean;
}

export interface AppState {
  profile: UserProfile;
  completedLessons: Record<string, LessonProgress>;
  skillStats: Record<SkillType, SkillStat>;
  mistakes: MistakeItem[];
  knownFlashcards: string[];
  mockAttempts: MockAttempt[];
}
