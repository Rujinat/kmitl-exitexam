export type SkillType =
  | "vocab"
  | "grammar"
  | "reading"
  | "listening"
  | "speaking"
  | "writing";
export type CefrLevel = "A1" | "A2" | "A2+" | "B1" | "B1+";

export interface LessonStudyGuide {
  titleTh: string;
  summaryTh: string;
  bulletPoints: string[];
  exampleEn: string;
  exampleTh: string;
}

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
  /** รูปแบบโจทย์: ปรนัย (default), ฝึกพูด, หรือฝึกเขียน */
  questionMode?: "choice" | "speaking" | "writing";
  /** ประโยคเป้าหมายสำหรับโจทย์ฝึกพูด */
  speakingTarget?: string;
  /** คำสำคัญที่ควรมีในโจทย์ฝึกเขียน */
  writingKeywords?: string[];
  /** จำนวนคำขั้นต่ำสำหรับโจทย์ฝึกเขียน */
  writingMinWords?: number;
  /** ตัวอย่างคำตอบสำหรับโจทย์ฝึกเขียน */
  writingSample?: string;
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
  /** คู่มือสรุปก่อนเริ่มเรียนบทนี้ (ไม่บังคับ) */
  studyGuide?: LessonStudyGuide;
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
  /** วันสอบเป้าหมายรูปแบบ YYYY-MM-DD (ใช้คำนวณ D-59) */
  examDate?: string;
  /** เป้าจำนวนข้อที่ต้องทำต่อวัน (คำนวณจากวันสอบ + เป้าคะแนน หรือปรับเอง) */
  dailyGoalQuestions: number;
  /** จำนวนข้อที่ทำไปแล้ววันนี้ */
  dailyQuestionsDone: number;
  /** วันที่ของ dailyQuestionsDone (YYYY-MM-DD) */
  dailyProgressDate: string;
  /** ผ่านหน้าตั้งค่าเริ่มต้น / มินิเทสวัดระดับแล้วหรือยัง */
  onboardingCompleted: boolean;
}

export interface PlacementResult {
  score: number;
  total: number;
  estimatedToeic: number;
  /** ผลรายข้อ 1–10: true = ตอบถูก, false = ตอบผิด */
  questionResults: boolean[];
  skillStats: Record<SkillType, SkillStat>;
  completedAt: string;
}

export interface TheoryTopic {
  id: string;
  skill: SkillType;
  level: CefrLevel;
  titleTh: string;
  subtitleEn: string;
  summaryTh: string;
  keyPoints: {
    heading: string;
    detailTh: string;
    exampleEn: string;
    exampleTh: string;
  }[];
  toeicHackTh: string;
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
  placementResult?: PlacementResult;
}
