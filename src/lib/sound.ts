// ============================================================================
// Web Audio API (Sound FX) & Web Speech API (Listening Lab)
// ออกแบบให้ทำงานได้ฝั่ง Client เท่านั้น (SSR-safe) โดยไม่ต้องใช้ไฟล์ MP3 ภายนอก
// ============================================================================

let audioContext: AudioContext | null = null;

/**
 * สร้างหรือดึง AudioContext ที่พร้อมใช้งาน (รองรับทั้ง Chrome, Edge, Safari)
 */
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;

  if (!AudioCtx) {
    return null;
  }

  if (!audioContext) {
    audioContext = new AudioCtx();
  }

  // เบราว์เซอร์สมัยใหม่จะ pause เสียงไว้จนกว่าผู้ใช้จะคลิกครั้งแรก
  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {
      // ข้ามไปอย่างเงียบ ๆ หากเบราว์เซอร์ยังไม่อนุญาตให้เล่นเสียง
    });
  }

  return audioContext;
}

/**
 * ฟังก์ชันช่วยเล่นโน้ตเสียงเดี่ยวด้วย Oscillator
 */
function playTone(
  ctx: AudioContext,
  frequency: number,
  startTime: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.14
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  // ทำ Fade-in / Fade-out สั้น ๆ เพื่อไม่ให้เสียงดัง "ป๊อก"
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/**
 * เสียงตอบถูก: โน้ตไล่ระดับขึ้นอย่างสดใส (สไตล์ Duolingo)
 */
export function playCorrect(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playTone(ctx, 523.25, now, 0.12, "triangle", 0.16); // C5
  playTone(ctx, 659.25, now + 0.09, 0.14, "triangle", 0.18); // E5
  playTone(ctx, 783.99, now + 0.18, 0.22, "sine", 0.18); // G5
}

/**
 * เสียงตอบผิด: เสียงทุ้มเบา ๆ เพื่อแจ้งเตือนโดยไม่ทำให้ตกใจ
 */
export function playWrong(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playTone(ctx, 220, now, 0.14, "triangle", 0.14); // A3
  playTone(ctx, 174.61, now + 0.11, 0.22, "sawtooth", 0.08); // F3
}

/**
 * เสียงผ่านด่าน / เลเวลอัป: Fanfare Arpeggio ฉลองความสำเร็จ
 */
export function playLevelUp(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 -> E5 -> G5 -> C6
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.1;
    const dur = idx === notes.length - 1 ? 0.4 : 0.15;
    playTone(ctx, freq, start, dur, "triangle", 0.16);
  });
}

/**
 * เสียงคลิกปุ่มเบา ๆ (Soft Pop)
 */
export function playClick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playTone(ctx, 620, now, 0.045, "sine", 0.08);
}

/**
 * อ่านออกเสียงภาษาอังกฤษด้วย Web Speech API สำหรับโหมด Listening Lab
 * @param text ข้อความภาษาอังกฤษที่ต้องการให้อ่าน
 * @param accent สำเนียง "en-US" (อเมริกัน) หรือ "en-GB" (อังกฤษ)
 * @param rate ความเร็วในการพูด (ค่าเริ่มต้น 0.95 เพื่อให้ผู้เรียนฟังทัน)
 * @param onEnd ฟังก์ชันที่จะถูกเรียกเมื่ออ่านจบ
 */
export function speakText(
  text: string,
  accent: "en-US" | "en-GB" = "en-US",
  rate = 0.95,
  onEnd?: () => void
): void {
  if (
    typeof window === "undefined" ||
    typeof window.speechSynthesis === "undefined"
  ) {
    onEnd?.();
    return;
  }

  try {
    // หยุดเสียงเก่าก่อนเริ่มพูดประโยคใหม่
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = accent;
    utterance.rate = Math.max(0.5, Math.min(2.0, rate));

    // พยายามเลือกเสียง (Voice) ที่ตรงกับสำเนียงที่ระบุ
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en"));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onend = () => {
      onEnd?.();
    };
    utterance.onerror = () => {
      onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}

/**
 * หยุดการอ่านออกเสียงทันที
 */
export function stopSpeaking(): void {
  if (
    typeof window === "undefined" ||
    typeof window.speechSynthesis === "undefined"
  ) {
    return;
  }

  try {
    window.speechSynthesis.cancel();
  } catch {
    // ละเว้นข้อผิดพลาดหากเบราว์เซอร์ไม่รองรับ
  }
}
