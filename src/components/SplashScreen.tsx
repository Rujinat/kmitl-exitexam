"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

export const SPLASH_REPLAY_EVENT = "kmitl:replay-splash";

const READY_FALLBACK_MS = 1200;

type SplashPhase = "enter" | "hold" | "exit";

const SplashLogo3D = dynamic(() => import("./SplashLogo3D"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full h-full flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden bg-[#FFFDF9] ring-2 ring-[#F26522]/60 shadow-[0_0_40px_rgba(242,101,34,0.35)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/kmitl-logo.jpg"
          alt=""
          className="w-full h-full object-cover scale-[1.09] translate-x-[1px]"
        />
      </div>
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
  // Start visible at frame 0 (SSR + initial client paint) so neither `/` nor `/onboarding` can flash
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<SplashPhase>("enter");
  const [runId, setRunId] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [skipping, setSkipping] = useState(false);
  const [is3DReady, setIs3DReady] = useState(false);

  const sequenceTimersRef = useRef<number[]>([]);
  const skipTimerRef = useRef<number | null>(null);
  const skippingRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const activeAudioRef = useRef<ActiveAudioHandle | null>(null);

  const clearSequenceTimers = useCallback(() => {
    sequenceTimersRef.current.forEach((id) => window.clearTimeout(id));
    sequenceTimersRef.current = [];
  }, []);

  const clearSkipTimer = useCallback(() => {
    if (skipTimerRef.current !== null) {
      window.clearTimeout(skipTimerRef.current);
      skipTimerRef.current = null;
    }
  }, []);

  const handle3DReady = useCallback(() => {
    if (skippingRef.current) return;
    setIs3DReady(true);
  }, []);

  const startReplay = useCallback(() => {
    skippingRef.current = false;
    clearSequenceTimers();
    clearSkipTimer();
    activeAudioRef.current?.fadeOut();
    activeAudioRef.current = null;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setReducedMotion(prefersReduced);
    setSkipping(false);
    setIs3DReady(false);
    setPhase("enter");
    setRunId((prev) => prev + 1);
    setVisible(true);

    activeAudioRef.current = playCinematicIntroChime(audioCtxRef);
  }, [clearSequenceTimers, clearSkipTimer]);

  const handleSkip = useCallback(() => {
    if (skippingRef.current) return;
    skippingRef.current = true;
    clearSequenceTimers();
    clearSkipTimer();
    activeAudioRef.current?.fadeOut();
    activeAudioRef.current = null;

    setSkipping(true);
    setPhase("exit");
    skipTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      skipTimerRef.current = null;
    }, 260);
  }, [clearSequenceTimers, clearSkipTimer]);

  // Initial mount: read reduced-motion preference + subscribe to replay events
  // (No sessionStorage gate: fresh loads & F5 always play the intro; in-app navigation never remounts RootLayout)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);

    const onReplay = () => {
      startReplay();
    };

    window.addEventListener(SPLASH_REPLAY_EVENT, onReplay);

    return () => {
      window.removeEventListener(SPLASH_REPLAY_EVENT, onReplay);
      clearSequenceTimers();
      clearSkipTimer();
      activeAudioRef.current?.fadeOut();
    };
  }, [startReplay, clearSequenceTimers, clearSkipTimer]);

  // Safety fallback: ensure countdown starts even if WebGL / texture takes longer than 1200ms
  useEffect(() => {
    if (!visible || is3DReady || skipping) return;

    const fallbackTimer = window.setTimeout(() => {
      if (!skippingRef.current) {
        setIs3DReady(true);
      }
    }, READY_FALLBACK_MS);

    return () => {
      window.clearTimeout(fallbackTimer);
    };
  }, [visible, is3DReady, skipping, runId]);

  // Regal ~4.25s timeline (1.6s for reduced motion) — starts only once 3D seal is ready
  useEffect(() => {
    if (!visible || !is3DReady || skipping || skippingRef.current) return;

    clearSequenceTimers();

    const holdAtMs = reducedMotion ? 300 : 1450;
    const exitAtMs = reducedMotion ? 1150 : 3500;
    const unmountAtMs = reducedMotion ? 1600 : 4250;

    const holdTimer = window.setTimeout(() => {
      setPhase("hold");
    }, holdAtMs);

    const exitTimer = window.setTimeout(() => {
      setPhase("exit");
    }, exitAtMs);

    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      clearSequenceTimers();
    }, unmountAtMs);

    sequenceTimersRef.current = [holdTimer, exitTimer, doneTimer];

    return () => {
      clearSequenceTimers();
    };
  }, [visible, is3DReady, skipping, runId, reducedMotion, clearSequenceTimers]);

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
        "bg-[#120D0A] transition-opacity ease-out",
        skipping
          ? "duration-200"
          : reducedMotion
            ? "delay-[120ms] duration-[330ms]"
            : "delay-[260ms] duration-[490ms]",
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100",
      ].join(" ")}
    >
      {/* Warm obsidian ambient foundation infused with subtle KMITL ember glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, #1F140D 0%, #120D0A 62%, #0C0806 100%)",
        }}
      />

      {/* Subtle architectural grid depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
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

      {/* Layered KMITL Orange & Warm Amber-Gold radial nebula spotlight */}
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
              "radial-gradient(circle at 50% 50%, rgba(242,101,34,0.44) 0%, rgba(255,183,3,0.24) 34%, rgba(242,101,34,0.08) 58%, transparent 74%)",
          }}
        />
      </div>

      {/* Secondary warm amber-cream core halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[41%] -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(255,251,247,0.22) 0%, rgba(255,183,3,0.24) 38%, rgba(242,101,34,0.12) 60%, transparent 78%)",
        }}
      />

      {/* Soft warm espresso-obsidian edge vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, transparent 30%, rgba(12,7,4,0.74) 100%)",
        }}
      />

      {/* Top & bottom subtle luminous horizon hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F26522]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#FFB703]/40 to-transparent"
      />

      {/* Main Centered Cinematic Stage */}
      <div
        key={runId}
        className={[
          "relative z-10 flex flex-col items-center justify-center px-6 text-center transition-all ease-out",
          skipping
            ? "duration-150"
            : reducedMotion
              ? "duration-[250ms]"
              : "duration-[420ms]",
          isExiting ? "scale-[1.04] opacity-0 -translate-y-2" : "scale-100 opacity-100 translate-y-0",
        ].join(" ")}
      >
        {/* 3D Medallion Centerpiece */}
        <div className="relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
          {/* Subtle orbital ring behind 3D canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full border border-[#FFB703]/20 shadow-[0_0_60px_rgba(242,101,34,0.2)]"
          />
          <SplashLogo3D phase={phase} onReady={handle3DReady} />
        </div>

        {/* Staggered Cinematic Typography */}
        <div className="mt-1 sm:mt-2 flex flex-col items-center">
          {/* Institutional Pill Badge */}
          <div
            className="animate-splash-fade-up inline-flex items-center gap-2 rounded-full border border-[#FFB703]/30 bg-[#FFFBF7]/[0.05] px-3.5 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(242,101,34,0.16)]"
            style={{ animationDelay: reducedMotion ? "40ms" : "140ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F26522] shadow-[0_0_8px_#F26522]" />
            <span className="text-[9px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#FFFBF7]/90 uppercase">
              KING MONGKUT&apos;S INSTITUTE OF TECHNOLOGY LADKRABANG
            </span>
          </div>

          {/* Main Title */}
          <h1
            className="animate-splash-fade-up mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFFBF7] drop-shadow-[0_4px_24px_rgba(12,7,4,0.75)]"
            style={{ animationDelay: reducedMotion ? "90ms" : "300ms" }}
          >
            <span>KMITL </span>
            <span className="bg-gradient-to-r from-[#F26522] via-[#FFB703] to-[#FFFBF7] bg-clip-text text-transparent animate-splash-shimmer">
              TOEIC QUEST
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="animate-splash-fade-up mt-2.5 text-[11px] sm:text-xs font-medium tracking-[0.24em] text-[#FFFBF7]/75 uppercase"
            style={{ animationDelay: reducedMotion ? "140ms" : "460ms" }}
          >
            A1 → B1+ · 6-SKILL EXIT EXAM PLATFORM
          </p>

          {/* Sleek Glowing Horizontal Progress Bar (begins smoothly over 3.5s once 3D seal is ready) */}
          <div
            className="animate-splash-fade-up mt-6 w-56 sm:w-72"
            style={{ animationDelay: reducedMotion ? "180ms" : "560ms" }}
          >
            <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#FFFBF7]/[0.12]">
              <div
                className={[
                  "h-full w-full origin-left rounded-full bg-gradient-to-r from-[#F26522] via-[#FFB703] to-[#FFFBF7] shadow-[0_0_16px_rgba(242,101,34,0.85)]",
                  is3DReady ? "animate-splash-bar-fill" : "scale-x-0",
                ].join(" ")}
                style={
                  is3DReady
                    ? { animationDuration: reducedMotion ? "1.15s" : "3.5s" }
                    : undefined
                }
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
              : "duration-[360ms]",
          isExiting ? "opacity-100 scale-100" : "opacity-0 scale-90",
        ].join(" ")}
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 44%, rgba(255,251,247,1) 0%, rgba(255,239,214,0.96) 42%, rgba(255,251,247,1) 100%)",
        }}
      />

      {/* Sleek Translucent Bottom-Right Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className={[
          "fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-30",
          "inline-flex items-center gap-1.5 rounded-full px-4 py-2",
          "border border-[#FFFBF7]/20 bg-[#FFFBF7]/[0.07] text-xs sm:text-sm font-medium text-[#FFFBF7]/90",
          "backdrop-blur-md shadow-[0_8px_24px_rgba(12,7,4,0.45)]",
          "hover:bg-[#FFFBF7]/[0.15] hover:border-[#FFB703]/50 hover:text-[#FFFBF7]",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB703]/70",
          "transition-all duration-200 cursor-pointer",
          isExiting ? "opacity-0 pointer-events-none" : "opacity-100",
        ].join(" ")}
      >
        <span>ข้าม (Skip)</span>
        <span aria-hidden="true" className="text-[#FFB703] text-xs">
          →
        </span>
      </button>
    </div>
  );
}
