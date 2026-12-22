"use client";

import React, { useState } from "react";
import { X, Sparkles, LogOut, User, Mail, Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function AuthModal() {
  const {
    state,
    isAuthModalOpen,
    closeAuthModal,
    authLoading,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    setGuestName,
  } = useApp();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [guestInput, setGuestInput] = useState(state.profile.displayName);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const supabaseReady = isSupabaseConfigured();
  const { profile } = state;

  const handleGoogle = async () => {
    setErrorMsg(null);
    const res = await signInWithGoogle();
    if (res.error) setErrorMsg(res.error);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    if (!email.trim() || !password.trim()) {
      setErrorMsg("กรุณากรอกอีเมลและรหัสผ่านให้ครบ");
      return;
    }
    if (mode === "signin") {
      const res = await signInWithEmail(email.trim(), password);
      if (res.error) setErrorMsg(res.error);
    } else {
      const res = await signUpWithEmail(email.trim(), password, displayName.trim() || email.split("@")[0]);
      if (res.error) setErrorMsg(res.error);
      else setInfoMsg("สมัครสมาชิกสำเร็จ! หากระบบเปิดยืนยันอีเมล กรุณาตรวจสอบกล่องข้อความ");
    }
  };

  const handleSaveGuestName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestInput.trim()) return;
    setGuestName(guestInput.trim());
    setInfoMsg("เปลี่ยนชื่อผู้เล่นเรียบร้อยแล้ว!");
    setTimeout(() => closeAuthModal(), 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4"
      onClick={closeAuthModal}
    >
      <div
        className="w-full max-w-md bg-white rounded-3xl border-2 border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#F26522] to-[#FF8A4C] p-5 text-white flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold">
              {profile.isGuest ? "เข้าสู่ระบบ KMITL TOEIC Quest" : "บัญชีผู้เรียนของคุณ"}
            </h2>
            <p className="text-xs text-orange-100">
              บันทึกความคืบหน้าข้ามอุปกรณ์ &amp; ติดอันดับ Leaderboard
            </p>
          </div>
          <button
            type="button"
            onClick={closeAuthModal}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            aria-label="ปิดหน้าต่าง"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* กรณีล็อกอินแล้ว */}
          {!profile.isGuest ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-orange-50 border border-orange-200">
                <div className="w-12 h-12 rounded-2xl bg-[#F26522] text-white font-extrabold text-xl flex items-center justify-center">
                  {profile.displayName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="font-extrabold text-slate-800 truncate">{profile.displayName}</div>
                  <div className="text-xs text-slate-500 truncate">{profile.email}</div>
                  <div className="text-xs font-bold text-[#F26522] mt-0.5">
                    {profile.totalXp} XP • 🔥 {profile.streakDays} วันติด
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={signOut}
                className="w-full btn-3d-white py-3 flex items-center justify-center gap-2 text-rose-600 border-rose-200 hover:bg-rose-50"
              >
                <LogOut className="w-4 h-4" />
                <span>ออกจากระบบ</span>
              </button>
            </div>
          ) : (
            <>
              {/* แบนเนอร์แจ้งโอน Guest XP อัตโนมัติ */}
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-200 p-3.5 flex items-start gap-2.5">
                <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 leading-relaxed">
                  <span className="font-extrabold">XP ที่เล่นแบบ Guest {profile.totalXp} แต้ม</span>{" "}
                  จะถูกโอนเข้าบัญชีอัตโนมัติทันทีที่เข้าสู่ระบบ!
                </div>
              </div>

              {/* แจ้งเตือนกรณี Error / Info */}
              {errorMsg && (
                <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {infoMsg && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{infoMsg}</span>
                </div>
              )}

              {/* ปุ่ม Google 1-Click Login */}
              <button
                type="button"
                disabled={authLoading}
                onClick={handleGoogle}
                className="w-full btn-3d-white py-3 px-4 flex items-center justify-center gap-3 text-sm disabled:opacity-60"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>เข้าสู่ระบบด้วย Google (1 คลิก)</span>
              </button>

              {supabaseReady ? (
                <>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <div className="flex-1 h-px bg-slate-200" />
                    <span>หรือใช้อีเมล</span>
                    <div className="flex-1 h-px bg-slate-200" />
                  </div>

                  {/* แท็บ Sign In / Sign Up */}
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-slate-100 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signin");
                        setErrorMsg(null);
                      }}
                      className={`py-2 rounded-xl transition-colors ${
                        mode === "signin" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                      }`}
                    >
                      เข้าสู่ระบบ
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signup");
                        setErrorMsg(null);
                      }}
                      className={`py-2 rounded-xl transition-colors ${
                        mode === "signup" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"
                      }`}
                    >
                      สมัครสมาชิกใหม่
                    </button>
                  </div>

                  <form onSubmit={handleEmailSubmit} className="space-y-3">
                    {mode === "signup" && (
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          placeholder="ชื่อที่แสดง (เช่น Somchai KMITL)"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] outline-none text-sm"
                        />
                      </div>
                    )}
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        placeholder="อีเมล (เช่น 6601xxxx@kmitl.ac.th)"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] outline-none text-sm"
                      />
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="password"
                        placeholder="รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] outline-none text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full btn-3d-orange py-3 text-sm disabled:opacity-60"
                    >
                      {authLoading
                        ? "กำลังดำเนินการ..."
                        : mode === "signin"
                        ? "เข้าสู่ระบบด้วยอีเมล"
                        : "สร้างบัญชี & โอน XP"}
                    </button>
                  </form>
                </>
              ) : (
                /* โหมด Demo กรณียังไม่ได้ตั้งค่า .env.local */
                <div className="space-y-3 pt-2 border-t border-slate-200">
                  <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-xs text-sky-900 leading-relaxed">
                    <span className="font-bold">โหมด Local Demo:</span> ยังไม่ได้เชื่อมต่อ Supabase —
                    คุณสามารถเปลี่ยนชื่อผู้เล่นแบบ Guest เพื่อทดสอบทุกฟีเจอร์ได้ทันที!
                  </div>
                  <form onSubmit={handleSaveGuestName} className="flex gap-2">
                    <input
                      type="text"
                      value={guestInput}
                      onChange={(e) => setGuestInput(e.target.value)}
                      placeholder="ตั้งชื่อผู้เล่น..."
                      className="flex-1 px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-[#F26522] outline-none text-sm"
                    />
                    <button type="submit" className="btn-3d-orange px-4 py-2.5 text-sm shrink-0">
                      บันทึกชื่อ
                    </button>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
