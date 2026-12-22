import type { MockAttempt, SkillStat, SkillType } from "@/types";

// ชื่อทักษะภาษาไทยสำหรับแสดงบนหน้า Dashboard และ Analytics
const SKILL_LABELS_TH: Record<SkillType, string> = {
  vocab: "คำศัพท์ (Vocabulary)",
  grammar: "ไวยากรณ์ (Grammar)",
  reading: "การอ่าน (Reading)",
  listening: "การฟัง (Listening)",
};

const ALL_SKILLS: SkillType[] = ["vocab", "grammar", "reading", "listening"];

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
 * 1. ความแม่นยำเฉลี่ยของทั้ง 4 ทักษะ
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
