import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/supabase";
import type { LeaderboardEntry } from "@/types";

// ข้อมูลตัวอย่างนักศึกษา KMITL สำหรับแสดงผลทันทีเมื่อยังไม่ได้เชื่อมต่อ Supabase หรือยังไม่มีข้อมูลจริง
const DEMO_KMITL_STUDENTS = [
  {
    id: "demo-1",
    displayName: "NongSom KMITL",
    weeklyXp: 840,
    totalXp: 3420,
    streakDays: 14,
    estimatedToeic: 765,
  },
  {
    id: "demo-2",
    displayName: "P'Beam CE",
    weeklyXp: 760,
    totalXp: 3180,
    streakDays: 11,
    estimatedToeic: 730,
  },
  {
    id: "demo-3",
    displayName: "Ploy IT-67",
    weeklyXp: 690,
    totalXp: 2890,
    streakDays: 9,
    estimatedToeic: 695,
  },
  {
    id: "demo-4",
    displayName: "Mint Arch",
    weeklyXp: 615,
    totalXp: 2450,
    streakDays: 7,
    estimatedToeic: 650,
  },
  {
    id: "demo-5",
    displayName: "Boss EE",
    weeklyXp: 540,
    totalXp: 2190,
    streakDays: 6,
    estimatedToeic: 625,
  },
  {
    id: "demo-6",
    displayName: "Fai Sci",
    weeklyXp: 470,
    totalXp: 1940,
    streakDays: 5,
    estimatedToeic: 590,
  },
  {
    id: "demo-7",
    displayName: "Ken Aero",
    weeklyXp: 395,
    totalXp: 1620,
    streakDays: 4,
    estimatedToeic: 560,
  },
  {
    id: "demo-8",
    displayName: "view_kmitl",
    weeklyXp: 310,
    totalXp: 1280,
    streakDays: 3,
    estimatedToeic: 525,
  },
];

function getDemoLeaderboard(mode: "weekly" | "alltime"): LeaderboardEntry[] {
  return [...DEMO_KMITL_STUDENTS]
    .sort((a, b) =>
      mode === "weekly" ? b.weeklyXp - a.weeklyXp : b.totalXp - a.totalXp
    )
    .map((student) => ({
      id: student.id,
      displayName: student.displayName,
      xp: mode === "weekly" ? student.weeklyXp : student.totalXp,
      streakDays: student.streakDays,
      estimatedToeic: student.estimatedToeic,
    }));
}

/**
 * GET /api/leaderboard?mode=weekly|alltime
 * ดึงอันดับผู้เรียน Top 25 จาก Supabase (และ fallback เป็นข้อมูลตัวอย่างนักศึกษา KMITL อัตโนมัติ)
 */
export async function GET(request: NextRequest) {
  const modeParam = request.nextUrl.searchParams.get("mode");
  const mode: "weekly" | "alltime" =
    modeParam === "alltime" ? "alltime" : "weekly";

  if (isSupabaseConfigured()) {
    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!.trim(),
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!.trim()
      );

      const orderColumn = mode === "weekly" ? "weekly_xp" : "total_xp";

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, display_name, avatar_url, total_xp, weekly_xp, streak_days, estimated_toeic"
        )
        .order(orderColumn, { ascending: false })
        .limit(25);

      if (!error && data && data.length > 0) {
        const entries: LeaderboardEntry[] = data.map((row) => ({
          id: row.id,
          displayName: row.display_name || "KMITL Learner",
          avatarUrl: row.avatar_url ?? undefined,
          xp: mode === "weekly" ? row.weekly_xp ?? 0 : row.total_xp ?? 0,
          streakDays: row.streak_days ?? 1,
          estimatedToeic: row.estimated_toeic ?? 350,
        }));

        return NextResponse.json({
          entries,
          mode,
          source: "supabase",
        });
      }
    } catch (error) {
      console.warn(
        "[GET /api/leaderboard] ใช้ข้อมูล Demo เนื่องจากเชื่อมต่อ Supabase ไม่ได้:",
        error
      );
    }
  }

  return NextResponse.json({
    entries: getDemoLeaderboard(mode),
    mode,
    source: "demo",
  });
}
