"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BarChart3,
  Layers,
  ShieldAlert,
  Timer,
  Flame,
  Heart,
  Zap,
  Sparkles,
  LogIn,
  BookOpen,
  Trophy,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { triggerSplashReplay } from "@/components/SplashScreen";

const NAV_ITEMS = [
  { href: "/", label: "หน้าหลัก", shortLabel: "หน้าหลัก", icon: Home, mobile: true },
  { href: "/mock", label: "การสอบ (Mini-Mock)", shortLabel: "การสอบ", icon: Timer, mobile: true },
  { href: "/theory", label: "ทฤษฎีความรู้", shortLabel: "ทฤษฎี", icon: BookOpen, mobile: true },
  { href: "/flashcards", label: "แฟลชการ์ดศัพท์", shortLabel: "คำศัพท์", icon: Layers, mobile: true },
  { href: "/mistakes", label: "คลังข้อผิด", shortLabel: "จุดอ่อน", icon: ShieldAlert, hasMistakeBadge: true, mobile: true },
  { href: "/dashboard", label: "แดชบอร์ดสถิติ", shortLabel: "สถิติ", icon: BarChart3, mobile: true },
  // แสดง Leaderboard เฉพาะ Desktop Sidebar (ไม่แตะต้อง Mobile Bottom Bar 6 แท็บเดิม)
  { href: "/leaderboard", label: "Leaderboard", shortLabel: "อันดับ", icon: Trophy, mobile: false },
];

export default function Navbar() {
  const pathname = usePathname();
  const { state, openAuthModal } = useApp();

  // ซ่อน Navbar ในหน้าทำแบบฝึกหัดและหน้า Onboarding เพื่อให้โฟกัสเต็มจอ
  if (pathname?.startsWith("/learn/") || pathname === "/onboarding") {
    return null;
  }

  const unresolvedMistakes = state.mistakes.filter((m) => !m.resolved).length;
  const { profile } = state;

  return (
    <>
      {/* ===== DESKTOP LEFT SIDEBAR ===== */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r-2 border-slate-200/80 z-30">
        {/* โลโก้ KMITL TOEIC */}
        <div className="p-5 border-b border-slate-100">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-white ring-2 ring-[#F26522]/40 shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <img
                src="/kmitl-logo.jpg"
                alt="KMITL Seal"
                className="w-full h-full object-cover scale-[1.09]"
              />
            </div>
            <div>
              <div className="font-extrabold text-lg tracking-tight text-slate-800 leading-none">
                KMITL <span className="text-[#F26522]">TOEIC</span>
              </div>
              <div className="text-[11px] font-bold text-slate-400 mt-1">
                A2 → Exit Exam Quest
              </div>
            </div>
          </Link>
        </div>

        {/* เมนูหลัก */}
        <nav className="flex-1 p-3 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                  active
                    ? "bg-orange-50 text-[#F26522] border-2 border-[#F26522]/40 shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 border-2 border-transparent"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${active ? "text-[#F26522]" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </span>
                {item.hasMistakeBadge && unresolvedMistakes > 0 && (
                  <span className="px-2 py-0.5 text-[11px] font-extrabold rounded-full bg-rose-500 text-white">
                    {unresolvedMistakes}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* การ์ดสถานะผู้เรียน + ปุ่มเข้าสู่ระบบ */}
        <div className="p-4 border-t border-slate-100 space-y-3 bg-orange-50/40">
          <div className="grid grid-cols-3 gap-1.5 text-center">
            <div className="bg-white rounded-xl py-2 border border-slate-200/80">
              <div className="flex items-center justify-center gap-1 text-orange-500 font-extrabold text-sm">
                <Flame className="w-4 h-4 fill-orange-500" />
                {profile.streakDays}
              </div>
              <div className="text-[10px] text-slate-400 font-bold">Streak</div>
            </div>
            <div className="bg-white rounded-xl py-2 border border-slate-200/80">
              <div className="flex items-center justify-center gap-1 text-rose-500 font-extrabold text-sm">
                <Heart className="w-4 h-4 fill-rose-500" />
                {profile.hearts}
              </div>
              <div className="text-[10px] text-slate-400 font-bold">Hearts</div>
            </div>
            <div className="bg-white rounded-xl py-2 border border-slate-200/80">
              <div className="flex items-center justify-center gap-1 text-amber-500 font-extrabold text-sm">
                <Zap className="w-4 h-4 fill-amber-400" />
                {profile.totalXp}
              </div>
              <div className="text-[10px] text-slate-400 font-bold">XP</div>
            </div>
          </div>

          <button
            type="button"
            onClick={triggerSplashReplay}
            className="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#F26522] bg-orange-50 hover:bg-orange-100/90 border border-[#F26522]/25 flex items-center justify-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>เล่น Intro 3D</span>
          </button>

          <button
            type="button"
            onClick={openAuthModal}
            className={`w-full py-2.5 px-3 rounded-2xl text-xs font-extrabold flex items-center justify-center gap-2 transition-all ${
              profile.isGuest ? "btn-3d-orange" : "btn-3d-white"
            }`}
          >
            {profile.isGuest ? (
              <>
                <LogIn className="w-4 h-4" />
                <span>เข้าสู่ระบบ / บันทึก XP</span>
              </>
            ) : (
              <>
                <span className="w-5 h-5 rounded-full bg-[#F26522] text-white flex items-center justify-center text-[10px]">
                  {profile.displayName.charAt(0).toUpperCase()}
                </span>
                <span className="truncate">{profile.displayName}</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* ===== MOBILE TOP STATUS BAR ===== */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b-2 border-slate-200/80 px-4 py-2.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-white ring-2 ring-[#F26522]/40 shadow-sm shrink-0">
            <img
              src="/kmitl-logo.jpg"
              alt="KMITL Seal"
              className="w-full h-full object-cover scale-[1.09]"
            />
          </div>
          <span className="font-extrabold text-sm text-slate-800">
            KMITL <span className="text-[#F26522]">TOEIC</span>
          </span>
        </Link>

        <div className="flex items-center gap-2.5 text-xs font-extrabold">
          <span className="flex items-center gap-0.5 text-orange-500">
            <Flame className="w-4 h-4 fill-orange-500" />
            {profile.streakDays}
          </span>
          <span className="flex items-center gap-0.5 text-rose-500">
            <Heart className="w-4 h-4 fill-rose-500" />
            {profile.hearts}
          </span>
          <span className="flex items-center gap-0.5 text-amber-500">
            <Zap className="w-4 h-4 fill-amber-400" />
            {profile.totalXp}
          </span>
          <button
            type="button"
            onClick={openAuthModal}
            className="px-2.5 py-1 rounded-xl bg-orange-100 text-[#F26522] hover:bg-orange-200 transition-colors"
          >
            {profile.isGuest ? "ล็อกอิน" : profile.displayName.slice(0, 6)}
          </button>
        </div>
      </header>

      {/* ===== MOBILE & TABLET BOTTOM NAVIGATION (6 แท็บหลัก) ===== */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t-2 border-slate-200/90 px-1 py-1.5 grid grid-cols-6 gap-0.5">
        {NAV_ITEMS.filter((item) => item.mobile).map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 px-1 py-1 rounded-xl text-[10px] font-bold transition-colors ${
                active ? "text-[#F26522] bg-orange-50" : "text-slate-400"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.shortLabel}</span>
              {item.hasMistakeBadge && unresolvedMistakes > 0 && (
                <span className="absolute -top-0.5 right-0.5 min-w-[16px] h-4 px-1 text-[9px] font-extrabold rounded-full bg-rose-500 text-white flex items-center justify-center">
                  {unresolvedMistakes}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
