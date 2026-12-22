import type { MockAttempt, SkillStat, SkillType } from "@/types";

// ชื่อทักษะภาษาไทยสำหรับแสดงบนหน้า Dashboard และ Analytics
export const SKILL_LABELS_TH: Record<SkillType, string> = {
  vocab: "คำศัพท์ (Vocabulary)",
  grammar: "ไวยากรณ์ (Grammar)",
  reading: "การอ่าน (Reading)",
  listening: "การฟัง (Listening)",
  speaking: "การพูด (Speaking)",
  writing: "การเขียน (Writing)",
};

export const ALL_SKILLS: SkillType[] = [
  "listening",
  "reading",
  "grammar",
  "vocab",
  "speaking",
  "writing",
];

/**
 * สร้างอ็อบเจกต์สถิติทักษะเริ่มต้นครบทั้ง 6 ทักษะ ({ correct: 0, total: 0 })
 */
export function createEmptySkillStats(): Record<SkillType, SkillStat> {
  return {
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
    speaking: { correct: 0, total: 0 },
    writing: { correct: 0, total: 0 },
  };
}

/**
 * คำนวณเปอร์เซ็นต์ความแม่นยำ (0 - 100) ของทักษะนั้น ๆ
 * ถ้ายังไม่เคยทำโจทย์ (total === 0) จะคืนค่า 0
 */
export function getSkillAccuracy(stat: SkillStat): number {
  if (!stat || stat.total <= 0) {
    return 0;
  }
  const rawPercent = (stat.correct / stat.total) * 100;
  return Math.max(0, Math.min(100, Math.round(rawPercent)));
}

/**
 * แปลงคะแนนเปอร์เซ็นต์ของบทเรียนเป็นจำนวนดาว (0 - 3 ดาว)
 * - 90% ขึ้นไป = 3 ดาว
 * - 70% ขึ้นไป = 2 ดาว
 * - 50% ขึ้นไป = 1 ดาว
 * - ต่ำกว่า 50% = 0 ดาว
 */
export function calculateStars(scorePercent: number): 0 | 1 | 2 | 3 {
  if (scorePercent >= 90) return 3;
  if (scorePercent >= 70) return 2;
  if (scorePercent >= 50) return 1;
  return 0;
}

/**
 * ประมาณการคะแนน TOEIC (ช่วง 350 - 950 ปัดเศษเป็นหลัก 5)
 * เริ่มต้นที่ระดับพื้นฐาน A2 (~350) และปรับขึ้นตาม:
 * 1. ความแม่นยำเฉลี่ยของทั้ง 6 ทักษะ
 * 2. จำนวนบทเรียนที่เรียนจบแล้ว
 * 3. คะแนนจาก Mini Mock Test ล่าสุด (ถ้ามี)
 */
export function calculateEstimatedToeic(
  skillStats: Record<SkillType, SkillStat>,
  completedCount: number,
  mockAttempts: MockAttempt[]
): number {
  const BASELINE_SCORE = 350;
  const MAX_SCORE = 950;

  // 1. คำนวณความแม่นยำเฉลี่ยจากทักษะที่เคยฝึกแล้ว
  const attemptedSkills = ALL_SKILLS.filter(
    (skill) => (skillStats[skill]?.total ?? 0) > 0
  );

  const averageAccuracy =
    attemptedSkills.length > 0
      ? attemptedSkills.reduce(
          (sum, skill) => sum + getSkillAccuracy(skillStats[skill]),
          0
        ) / attemptedSkills.length
      : 0;

  // โบนัสจากความแม่นยำ (สูงสุด +420 คะแนน)
  const accuracyBonus = (averageAccuracy / 100) * 420;

  // โบนัสจากจำนวนบทเรียนที่เรียนจบ (สูงสุด +180 คะแนน เมื่อจบครบ ~12 บทเรียน)
  const lessonRatio = Math.min(1, Math.max(0, completedCount) / 12);
  const lessonBonus = lessonRatio * 180;

  let estimated = BASELINE_SCORE + accuracyBonus + lessonBonus;

  // 2. หากเคยทำ Mini Mock Test แล้ว ให้นำคะแนน Mock ล่าสุดมาถ่วงน้ำหนัก 45%
  if (mockAttempts && mockAttempts.length > 0) {
    const latestMock = [...mockAttempts].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )[0];

    if (latestMock && latestMock.estimatedToeic > 0) {
      estimated = estimated * 0.55 + latestMock.estimatedToeic * 0.45;
    }
  }

  // จำกัดให้อยู่ในช่วง 350 - 950 และปัดเศษให้ลงท้ายด้วย 0 หรือ 5 (เหมือนคะแนน TOEIC จริง)
  const clamped = Math.max(BASELINE_SCORE, Math.min(MAX_SCORE, estimated));
  return Math.round(clamped / 5) * 5;
}

/**
 * ค้นหาทักษะที่อ่อนที่สุดของผู้เรียนเพื่อแนะนำบทเรียนที่ควรฝึกเพิ่ม
 */
export function getWeakestSkill(skillStats: Record<SkillType, SkillStat>): {
  skill: SkillType;
  accuracy: number;
  labelTh: string;
} {
  let weakestSkill: SkillType = "vocab";
  let lowestAccuracy = Number.POSITIVE_INFINITY;

  for (const skill of ALL_SKILLS) {
    const stat = skillStats[skill] ?? { correct: 0, total: 0 };
    const accuracy = getSkillAccuracy(stat);

    if (accuracy < lowestAccuracy) {
      lowestAccuracy = accuracy;
      weakestSkill = skill;
    }
  }

  return {
    skill: weakestSkill,
    accuracy: lowestAccuracy === Number.POSITIVE_INFINITY ? 0 : lowestAccuracy,
    labelTh: SKILL_LABELS_TH[weakestSkill],
  };
}

/**
 * คำนวณจำนวนวันที่เหลือจนถึงวันสอบ (เช่น 59 สำหรับป้าย D-59)
 * คืนค่า null หากยังไม่ตั้งวันสอบ หรือ 0 หากถึงวันสอบแล้ว
 */
export function calculateDaysUntilExam(examDate?: string): number | null {
  if (!examDate) return null;
  const target = new Date(`${examDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = target.getTime() - todayStart.getTime();
  return Math.max(0, Math.ceil(diffMs / 86400000));
}

/**
 * คำนวณความเข้มข้นรายวัน (Daily Goal) อัตโนมัติจาก (เป้าคะแนน - คะแนนปัจจุบัน) และจำนวนวันที่เหลือก่อนสอบ
 */
export function calculateRecommendedDailyGoal(
  currentScore: number,
  targetScore: number,
  daysLeft: number | null
): {
  questionsPerDay: number;
  minutesPerDay: number;
  intensityLabelTh: string;
  intensityLevel: "light" | "moderate" | "intense" | "sprint";
} {
  const gap = Math.max(0, targetScore - currentScore);
  const safeDays = daysLeft && daysLeft > 0 ? daysLeft : 60;
  // คะแนนที่ต้องดันต่อวัน (Score per day)
  const pointsPerDay = gap / safeDays;

  if (gap <= 30 || pointsPerDay < 2) {
    return {
      questionsPerDay: 10,
      minutesPerDay: 5,
      intensityLabelTh: "สบายๆ (รักษาฟอร์ม)",
      intensityLevel: "light",
    };
  }
  if (pointsPerDay < 4.5) {
    return {
      questionsPerDay: 15,
      minutesPerDay: 10,
      intensityLabelTh: "เข้มข้นปานกลาง (กำลังดี)",
      intensityLevel: "moderate",
    };
  }
  if (pointsPerDay < 8) {
    return {
      questionsPerDay: 20,
      minutesPerDay: 15,
      intensityLabelTh: "เข้มข้นสูง (เร่งสปีด)",
      intensityLevel: "intense",
    };
  }
  return {
    questionsPerDay: 30,
    minutesPerDay: 20,
    intensityLabelTh: "โค้งสุดท้าย (Sprint!)",
    intensityLevel: "sprint",
  };
}

/**
 * แปลงคะแนนประมาณการเป็นช่วงคะแนน (เช่น 420 -> 390 - 450) แบบแอป Migii
 */
export function getEstimatedScoreRange(estimatedToeic: number): {
  min: number;
  max: number;
} {
  const min = Math.max(10, Math.round((estimatedToeic - 35) / 5) * 5);
  const max = Math.min(990, Math.round((estimatedToeic + 35) / 5) * 5);
  return { min, max };
}

/**
 * คำนวณคะแนน TOEIC เบื้องต้นจากมินิเทสวัดระดับ 10 ข้อ (ช่วง 150 - 850 ปัดหลัก 5)
 */
export function calculatePlacementToeic(score: number, total: number): number {
  if (total <= 0) return 350;
  const ratio = Math.max(0, Math.min(1, score / total));
  const raw = 150 + ratio * 700;
  return Math.round(raw / 5) * 5;
}
