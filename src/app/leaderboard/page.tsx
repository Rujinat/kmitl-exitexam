"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Trophy, Flame, Zap, LogIn, Crown, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LeaderboardEntry } from "@/types";
import { calculateEstimatedToeic } from "@/lib/scoring";

export default function LeaderboardPage() {
  const { state, openAuthModal } = useApp();
  const [mode, setMode] = useState<"weekly" | "alltime">("weekly");
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/leaderboard?mode=${mode}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const list: LeaderboardEntry[] = Array.isArray(data) ? data : data.entries || [];
        setEntries(list);
      })
      .catch(() => {
        if (active) setEntries([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [mode]);

  // คำนวณรายการอันดับรวม Smart Guest Preview (หากยังไม่ได้ล็อกอิน)
  const rankedList = useMemo(() => {
    const userXp = mode === "weekly" ? state.profile.weeklyXp : state.profile.totalXp;
    const userEstToeic = calculateEstimatedToeic(
      state.skillStats,
      Object.keys(state.completedLessons).length,
      state.mockAttempts
    );

    const base = entries.map((e) => ({
      ...e,
      isCurrentUser: !state.profile.isGuest && e.id === state.profile.id,
    }));

    const alreadyInList = base.some((e) => e.isCurrentUser);

    if (!alreadyInList) {
      base.push({
        id: state.profile.id,
        displayName: state.profile.displayName,
        avatarUrl: state.profile.avatarUrl,
        xp: userXp,
        streakDays: state.profile.streakDays,
        estimatedToeic: userEstToeic,
        isCurrentUser: true,
        isGuestPreview: state.profile.isGuest,
      });
    }

    return base.sort((a, b) => b.xp - a.xp);
  }, [entries, mode, state.profile, state.skillStats]);

  const top3 = rankedList.slice(0, 3);
  const myRank = rankedList.findIndex((e) => e.isCurrentUser) + 1;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header + Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-extrabold mb-1.5">
            <Trophy className="w-3.5 h-3.5" />
            <span>KMITL TOEIC Leaderboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800">ตารางอันดับนักสู้ TOEIC</h1>
          <p className="text-sm text-slate-500">
            สะสม XP จากการทำด่าน ซ่อมจุดอ่อน และสอบ Mini-Mock เพื่อขึ้นแท่น Top 3!
          </p>
        </div>

        {/* แท็บ This Week / All-Time */}
        <div className="inline-flex p-1 rounded-2xl bg-slate-200/70 self-start">
          <button
            type="button"
            onClick={() => setMode("weekly")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
              mode === "weekly" ? "bg-white text-[#F26522] shadow-sm" : "text-slate-600"
            }`}
          >
            รอบสัปดาห์ (This Week)
          </button>
          <button
            type="button"
            onClick={() => setMode("alltime")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
              mode === "alltime" ? "bg-white text-[#F26522] shadow-sm" : "text-slate-600"
            }`}
          >
            รวมตลอดกาล (All-Time)
          </button>
        </div>
      </div>

      {/* Smart Guest Preview Banner */}
      {state.profile.isGuest && (
        <div className="rounded-3xl border-2 border-dashed border-[#F26522] bg-orange-50/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-6 h-6 text-[#F26522] shrink-0 mt-0.5" />
            <div>
              <div className="font-extrabold text-sm sm:text-base text-slate-800">
                อันดับจำลองของคุณคือ <span className="text-[#F26522]">#{myRank}</span> — ล็อกอิน Google 1 คลิกเพื่อบันทึกคะแนนขึ้นบอร์ดถาวร!
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                XP ปัจจุบัน ({mode === "weekly" ? state.profile.weeklyXp : state.profile.totalXp} XP)
                จะถูกโอนเข้าบัญชีทันทีโดยไม่หาย
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openAuthModal}
            className="btn-3d-orange px-5 py-2.5 text-sm flex items-center justify-center gap-2 shrink-0"
          >
            <LogIn className="w-4 h-4" />
            <span>ล็อกอิน Google</span>
          </button>
        </div>
      )}

      {/* Top 3 Podium */}
      {!loading && top3.length >= 3 && (
        <div className="grid grid-cols-3 gap-3 sm:gap-5 items-end pt-4">
          {/* อันดับ 2 */}
          <div className="card-duo p-4 text-center space-y-2 bg-gradient-to-b from-slate-50 to-white">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-300 text-slate-800 font-black text-lg flex items-center justify-center">
              2
            </div>
            <div className="font-extrabold text-sm text-slate-800 truncate">{top3[1].displayName}</div>
            <div className="text-xs font-black text-[#F26522]">{top3[1].xp} XP</div>
            <div className="text-[11px] text-slate-400 font-bold">Est. {top3[1].estimatedToeic}</div>
          </div>

          {/* อันดับ 1 */}
          <div className="card-duo p-5 text-center space-y-2 bg-gradient-to-b from-amber-50 to-white border-amber-300 shadow-md -translate-y-2">
            <Crown className="w-7 h-7 text-amber-400 fill-amber-400 mx-auto" />
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-amber-400 to-[#F26522] text-white font-black text-xl flex items-center justify-center shadow">
              1
            </div>
            <div className="font-black text-sm sm:text-base text-slate-800 truncate">
              {top3[0].displayName}
            </div>
            <div className="text-sm font-black text-[#F26522]">{top3[0].xp} XP</div>
            <div className="text-[11px] text-amber-700 font-bold">Est. {top3[0].estimatedToeic}</div>
          </div>

          {/* อันดับ 3 */}
          <div className="card-duo p-4 text-center space-y-2 bg-gradient-to-b from-orange-50/50 to-white">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-700/80 text-white font-black text-lg flex items-center justify-center">
              3
            </div>
            <div className="font-extrabold text-sm text-slate-800 truncate">{top3[2].displayName}</div>
            <div className="text-xs font-black text-[#F26522]">{top3[2].xp} XP</div>
            <div className="text-[11px] text-slate-400 font-bold">Est. {top3[2].estimatedToeic}</div>
          </div>
        </div>
      )}

      {/* ตารางอันดับทั้งหมด */}
      <div className="card-duo overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm font-bold text-slate-400">
            กำลังโหลดตารางอันดับ...
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {rankedList.map((entry, idx) => {
              const rank = idx + 1;
              const isGuestRow = Boolean(entry.isGuestPreview);
              const isMe = Boolean(entry.isCurrentUser);

              return (
                <div
                  key={`${entry.id}-${idx}`}
                  className={`px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 ${
                    isGuestRow
                      ? "bg-orange-50/90 border-2 border-dashed border-[#F26522] m-2 rounded-2xl"
                      : isMe
                      ? "bg-orange-50/60"
                      : "hover:bg-slate-50/70"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center shrink-0 ${
                        rank === 1
                          ? "bg-amber-400 text-white"
                          : rank === 2
                          ? "bg-slate-300 text-slate-800"
                          : rank === 3
                          ? "bg-amber-700 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {rank}
                    </div>

                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F26522] to-amber-400 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {entry.displayName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-slate-800 truncate">
                          {entry.displayName}
                        </span>
                        {isGuestRow ? (
                          <span className="px-2 py-0.5 rounded-full bg-[#F26522] text-white text-[10px] font-extrabold">
                            อันดับจำลองของคุณ
                          </span>
                        ) : isMe ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">
                            คุณ
                          </span>
                        ) : null}
                      </div>
                      <div className="text-[11px] text-slate-400 font-bold flex items-center gap-2">
                        <span>Est. TOEIC {entry.estimatedToeic}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-0.5 text-orange-500">
                          <Flame className="w-3 h-3 fill-orange-500" /> {entry.streakDays} วัน
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 font-black text-sm sm:text-base text-[#F26522] shrink-0">
                    <Zap className="w-4 h-4 fill-amber-400 text-amber-500" />
                    <span>{entry.xp} XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
