"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

export const SPLASH_REPLAY_EVENT = "kmitl:replay-splash";

const SPLASH_STORAGE_KEY = "kmitl_toeic_splash_seen_v1";

type SplashPhase = "enter" | "hold" | "exit";

const SplashLogo3D = dynamic(() => import("./SplashLogo3D"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-full flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#F26522]/35 via-[#FFB703]/25 to-transparent blur-xl animate-pulse" />
    </div>
  ),
});

export function triggerSplashReplay(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SPLASH_REPLAY_EVENT));
}

interface ActiveAudioHandle {
  fadeOut: () => void;
}

/**
 * Self-contained Web Audio API Intro Chime:
 * Warm ascending C-major9 cinematic shimmer chord (C3, C4, E4, G4, B4, D5, G5)
 * Only invoked on explicit user-initiated replay events so browser autoplay policies never throw.
 */
function playCinematicIntroChime(audioCtxRef: {
  current: AudioContext | null;
}): ActiveAudioHandle | null {
  if (typeof window === "undefined") return null;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;

    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const now = ctx.currentTime;

    // Master output bus with warm low-pass filter sweep
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.24, now + 0.16);
    masterGain.gain.setValueAtTime(0.24, now + 1.15);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.55);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.setValueAtTime(1.1, now);
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + 0.72);
    filter.frequency.exponentialRampToValueAtTime(1350, now + 2.45);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Ascending C-major9 voices (warm foundation + shimmering upper extensions)
    const voices: Array<{
      freq: number;
      type: OscillatorType;
      delay: number;
      attack: number;
      duration: number;
      gain: number;
      detune?: number;
    }> = [
      { freq: 130.81, type: "sine", delay: 0.0, attack: 0.14, duration: 2.3, gain: 0.24 }, // C3 warmth
      { freq: 261.63, type: "triangle", delay: 0.05, attack: 0.08, duration: 2.05, gain: 0.17 }, // C4
      { freq: 329.63, type: "triangle", delay: 0.15, attack: 0.08, duration: 1.95, gain: 0.15 }, // E4
      { freq: 392.0, type: "sine", delay: 0.25, attack: 0.08, duration: 1.85, gain: 0.16 }, // G4
      { freq: 493.88, type: "sine", delay: 0.36, attack: 0.09, duration: 1.75, gain: 0.13 }, // B4 (maj7)
      { freq: 587.33, type: "sine", delay: 0.47, attack: 0.1, duration: 1.65, gain: 0.12 }, // D5 (9th)
      { freq: 783.99, type: "sine", delay: 0.6, attack: 0.12, duration: 1.45, gain: 0.075, detune: 5 }, // G5 shimmer
      { freq: 1046.5, type: "sine", delay: 0.72, attack: 0.14, duration: 1.2, gain: 0.045, detune: -4 }, // C6 sparkle
    ];

    voices.forEach((v) => {
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const start = now + v.delay;
      const peak = start + v.attack;
      const end = start + v.duration;

      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, start);
      if (v.detune) {
        osc.detune.setValueAtTime(v.detune, start);
      }

      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.linearRampToValueAtTime(v.gain, peak);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, end);

      osc.connect(noteGain);
      noteGain.connect(filter);

      osc.start(start);
      osc.stop(end + 0.04);
      osc.onended = () => {
        osc.disconnect();
        noteGain.disconnect();
      };
    });

    return {
      fadeOut: () => {
        try {
          const t = ctx.currentTime;
          masterGain.gain.cancelScheduledValues(t);
          masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), t);
          masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        } catch {
          // Ignore audio fade errors if context was already closed
        }
      },
    };
  } catch {
    return null;
  }
}

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<SplashPhase>("enter");
  const [runId, setRunId] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [skipping, setSkipping] = useState(false);

  const timersRef = useRef<number[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeAudioRef = useRef<ActiveAudioHandle | null>(null);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const startSequence = useCallback(
    (withChime: boolean) => {
      clearAllTimers();
      activeAudioRef.current?.fadeOut();
      activeAudioRef.current = null;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      setReducedMotion(prefersReduced);
      setSkipping(false);
      setRunId((prev) => prev + 1);
      setPhase("enter");
      setVisible(true);

      if (withChime) {
        activeAudioRef.current = playCinematicIntroChime(audioCtxRef);
      }

      const holdAtMs = prefersReduced ? 250 : 1050;
      const exitAtMs = prefersReduced ? 850 : 2250;
      const unmountAtMs = prefersReduced ? 1200 : 2850;

      const holdTimer = window.setTimeout(() => {
        setPhase("hold");
      }, holdAtMs);

      const exitTimer = window.setTimeout(() => {
        setPhase("exit");
      }, exitAtMs);

      const doneTimer = window.setTimeout(() => {
        setVisible(false);
        clearAllTimers();
      }, unmountAtMs);

      timersRef.current = [holdTimer, exitTimer, doneTimer];
    },
    [clearAllTimers]
  );

  const handleSkip = useCallback(() => {
    clearAllTimers();
    activeAudioRef.current?.fadeOut();
    activeAudioRef.current = null;

    setSkipping(true);
    setPhase("exit");
    const quickUnmount = window.setTimeout(() => {
      setVisible(false);
      clearAllTimers();
    }, 260);
    timersRef.current = [quickUnmount];
  }, [clearAllTimers]);

  // Initial mount: sessionStorage check + replay event listener
  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(SPLASH_STORAGE_KEY) === "1";
      if (!alreadySeen) {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      }
    } catch {
      // Fallback safely if sessionStorage is unavailable
      alreadySeen = false;
    }

    if (!alreadySeen) {
      startSequence(false);
    }

    const onReplay = () => {
      try {
        window.sessionStorage.setItem(SPLASH_STORAGE_KEY, "1");
      } catch {
        // Ignore storage write errors
      }
      startSequence(true);
    };

    window.addEventListener(SPLASH_REPLAY_EVENT, onReplay);

    return () => {
      window.removeEventListener(SPLASH_REPLAY_EVENT, onReplay);
      clearAllTimers();
      activeAudioRef.current?.fadeOut();
    };
  }, [startSequence, clearAllTimers]);

  // Lock body scroll while visible + allow Escape key to skip
  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, handleSkip]);

  if (!visible) return null;

  const isExiting = phase === "exit";
  const isHolding = phase === "hold";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="KMITL TOEIC Quest Intro"
      className={[
        "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden select-none",
        "bg-[#0B0A10] transition-opacity ease-out",
        skipping
          ? "duration-200"
          : reducedMotion
            ? "duration-300"
            : "delay-[180ms] duration-[420ms]",
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100",
      ].join(" ")}
    >
      {/* Subtle architectural grid depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,183,3,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,101,34,0.12) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(circle at 50% 44%, black 12%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 44%, black 12%, transparent 72%)",
        }}
      />

      {/* Layered KMITL Orange & Royal Gold radial nebula spotlight */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2",
          "w-[480px] h-[480px] sm:w-[680px] sm:h-[680px] rounded-full transition-all duration-700",
          isHolding ? "scale-105 opacity-100" : "scale-100 opacity-90",
        ].join(" ")}
      >
        <div
          className="w-full h-full rounded-full blur-3xl animate-splash-aura-pulse"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(242,101,34,0.42) 0%, rgba(255,183,3,0.22) 34%, rgba(242,101,34,0.06) 58%, transparent 74%)",
          }}
        />
      </div>

      {/* Secondary warm golden core halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[41%] -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,214,102,0.28) 0%, rgba(242,101,34,0.12) 50%, transparent 75%)",
        }}
      />

      {/* Soft cinematic edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 32%, rgba(5,4,9,0.72) 100%)",
        }}
      />

      {/* Top & bottom subtle luminous horizon hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F26522]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FFB703]/30 to-transparent"
      />

      {/* Main Centered Cinematic Stage */}
      <div
        key={runId}
        className={[
          "relative z-10 flex flex-col items-center justify-center px-6 text-center transition-all ease-out",
          reducedMotion ? "duration-300" : "duration-500",
          isExiting ? "scale-[1.04] opacity-0 -translate-y-2" : "scale-100 opacity-100 translate-y-0",
        ].join(" ")}
      >
        {/* 3D Medallion Centerpiece */}
        <div className="relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
          {/* Subtle orbital ring behind 3D canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full border border-[#FFB703]/15 shadow-[0_0_60px_rgba(242,101,34,0.18)]"
          />
          <SplashLogo3D phase={phase} />
        </div>

        {/* Staggered Cinematic Typography */}
        <div className="mt-1 sm:mt-2 flex flex-col items-center">
          {/* Institutional Pill Badge */}
          <div
            className="animate-splash-fade-up inline-flex items-center gap-2 rounded-full border border-[#FFB703]/25 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(242,101,34,0.14)]"
            style={{ animationDelay: reducedMotion ? "40ms" : "140ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522] shadow-[0_0_8px_#F26522]" />
            <span className="text-[9px] sm:text-[11px] font-semibold tracking-[0.2em] text-amber-100/90 uppercase">
              KING MONGKUT&apos;S INSTITUTE OF TECHNOLOGY LADKRABANG
            </span>
          </div>

          {/* Main Title */}
          <h1
            className="animate-splash-fade-up mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
            style={{ animationDelay: reducedMotion ? "90ms" : "300ms" }}
          >
            <span>KMITL </span>
            <span className="bg-gradient-to-r from-[#F26522] via-[#FFB703] to-[#FFF1C1] bg-clip-text text-transparent animate-splash-shimmer">
              TOEIC QUEST
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-splash-fade-up mt-2.5 text-[11px] sm:text-xs font-medium tracking-[0.24em] text-slate-300/85 uppercase"
            style={{ animationDelay: reducedMotion ? "140ms" : "460ms" }}
          >
            A1 → B1+ · 6-SKILL EXIT EXAM PLATFORM
          </p>

          {/* Sleek Glowing Horizontal Progress Bar */}
          <div
            className="animate-splash-fade-up mt-6 w-56 sm:w-72"
            style={{ animationDelay: reducedMotion ? "180ms" : "560ms" }}
          >
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-full rounded-full bg-gradient-to-r from-[#F26522] via-[#FFB703] to-[#FFF2C6] shadow-[0_0_16px_rgba(242,101,34,0.9)] animate-splash-bar-fill"
                style={{
                  animationDuration: reducedMotion ? "0.85s" : "2.25s",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Dark-to-Light Morph Veil: warm cream-gold radial bloom dissolving cleanly into #FFFBF7 */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 z-20 bg-[#FFFBF7] transition-all ease-out",
          skipping
            ? "duration-150"
            : reducedMotion
              ? "duration-200"
              : "duration-[300ms]",
          isExiting ? "opacity-100 scale-100" : "opacity-0 scale-90",
        ].join(" ")}
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 44%, rgba(255,251,247,1) 0%, rgba(255,244,224,0.96) 44%, rgba(255,251,247,1) 100%)",
        }}
      />

      {/* Sleek Translucent Bottom-Right Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className={[
          "fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-30",
          "inline-flex items-center gap-1.5 rounded-full px-4 py-2",
          "border border-white/15 bg-white/[0.07] text-xs sm:text-sm font-medium text-white/85",
          "backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
          "hover:bg-white/[0.15] hover:border-[#FFB703]/45 hover:text-white",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703]/70",
          "transition-all duration-200 cursor-pointer",
          isExiting ? "opacity-0 pointer-events-none" : "opacity-100",
        ].join(" ")}
      >
        <span>ข้าม (Skip)</span>
        <span aria-hidden="true" className="text-amber-300/90 text-xs">
          →
        </span>
      </button>
    </div>
  );
}
