# BLUEPRINT v2 — KMITL TOEIC Quest (A2 → Exit Exam)

## 1. เป้าหมายโปรเจกต์
เว็บแอปฝึกภาษาอังกฤษสำหรับสอบ **TOEIC Exit Exam (KMITL)** ผสาน **Bento Dashboard สไตล์ Migii TOEIC** เข้ากับ **Gamification สไตล์ Duolingo** ในโทน **ขาวคลีนตัดส้ม KMITL (`#F26522`)** เริ่มต้นจากระดับ **A2** (ไม่เริ่มจาก 0) โค้ดอ่านง่ายแก้หน้างานตอนพรีเซนต์ได้โดยไม่พึ่ง AI และ Deploy Public ฟรี 100%

## 2. Tech Stack (100% Free)
- **Framework**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Database & Auth**: Supabase Free Tier (PostgreSQL + Google OAuth + Email/Password)
- **Hosting**: Vercel Free Tier (`https://kmitl-exitexam.vercel.app` + `localhost:3000` ส่งอาจารย์)
- **Audio & FX**: Web Speech API (US/UK Accent + Speed) + Web Audio API (Sound FX)

## 3. ฟีเจอร์หลัก (Blueprint v2 — ครบตาม Request ทีม)
1. **Onboarding & Placement Mini-Test (`/onboarding`)**:
   - เลือกวันสอบเป้าหมาย (`D-59` countdown) + เป้าคะแนน Exit Exam (`450 / 500 / 550 / 600 / 700`)
   - ระบบคำนวณ **ความเข้มข้นรายวัน (Daily Goal)** อัตโนมัติจากช่องว่างคะแนนและวันสอบ (ปรับเองได้)
   - มินิเทสวัดระดับ **10 ข้อ** (Listening 3 + Vocab 2 + Grammar 3 + Reading 2) พร้อมปุ่ม **"ข้ามไปหน้าหลัก"** มุมขวาบน
   - หน้าผลลัพธ์ **วงแหวน Gauge (`10 → 990`) ล้อม Radar Chart 4 ทักษะ + วงกลมผลรายข้อ 1–10** (คลิกดูเฉลยภาษาไทยได้)
2. **Bento Home Dashboard (`/`)**:
   - ป้ายนับถอยหลัง `D-xx` + ระดับความเข้มข้นวันนี้
   - คะแนนประมาณการ (`min – max / target`), Streak (`x วัน`), Daily Goal (`x / 15 คำถาม`)
   - **เรียนตามเส้นทาง**: 4 Units (A2 → A2+ → B1 → B1+) รวม 16 ด่านย่อยแบบ Checklist + ปุ่มเริ่มเรียน
   - **การฝึกอบรม 4 ทักษะตรง TOEIC จริง**: การฟัง, การอ่าน, ไวยากรณ์, คำศัพท์
   - **เตรียมสอบ**: ข้อสอบ Mini-Mock (`/mock`), ทฤษฎีความรู้พื้นฐาน (`/theory`), ข้อที่ตอบผิด (`/mistakes`), และ Leaderboard (`/leaderboard`)
   - **ประวัติล่าสุด & สมุดบันทึก** (เชื่อม Flashcards 64 คำ, ด่านที่จบ, และข้อที่ตอบผิด)
3. **Listening Lab ฟรี 100%**: เสียงสำเนียง US/UK ปรับความเร็ว 0.8x / 1.0x / 1.2x + สคริปต์เฉลยหลังตอบ
4. **ทฤษฎีความรู้พื้นฐาน (`/theory`)**: สรุปสูตร TOEIC A2→B1+ 6 บท + TOEIC Hacks พร้อมปุ่มเข้าฝึกทันที
5. **Mistake Vault (`/mistakes`) & 64 Flashcards (`/flashcards`)**: ซ่อมข้อที่ตอบผิด (+10 XP/ข้อ) + การ์ดศัพท์ 3D พลิกได้
6. **Timed Mini-Mock Exam (`/mock`)**: จำลองสอบจับเวลาจริง 16 ข้อ + สรุปคะแนนคาดการณ์ + เฉลยภาษาไทยทุกข้อ
7. **Leaderboard (This Week & All-Time) + Smart Guest Mode (`/leaderboard`)**: แข่งรายสัปดาห์ & รวมตลอดกาล, Guest เห็นอันดับจำลองเทียบตารางจริง + โอน XP ขึ้นบอร์ดอัตโนมัติเมื่อ Login ด้วย Google

## 4. การแบ่งโฟลเดอร์งาน 2 คน & 3 Branch (`main`, `backend`, `frontend`)
- **`main`**: โค้ดเสถียรต่อ Auto-deploy ขึ้น Vercel (ล็อกสิทธิ์ให้ PM/Backend รีวิวและ Merge คนเดียว)
- **`backend` (คุณ — PM + Backend + DB + Deploy)**: `src/app/api/`, `src/lib/`, `src/data/`, `src/types/`, `src/context/AppContext.tsx`, `supabase/`
- **`frontend` (เพื่อน — UI/UX)**: `src/components/`, หน้าจอใน `src/app/` (`page.tsx`, `onboarding/`, `theory/`, `learn/`, `dashboard/`, `flashcards/`, `mistakes/`, `mock/`, `leaderboard/`), `src/app/globals.css`, `tailwind.config.ts`

## 5. เอกสารประกอบสำหรับทีม
- คู่มือฉบับเต็มเริ่มจาก 0 (อธิบายทุกไฟล์ & ทุกเรื่อง): `docs/COMPLETE_MANUAL_FROM_ZERO.md`
- คู่มือ Git 3 Branch & สิ่งที่เพื่อน Frontend แก้ได้/ห้ามแก้: `docs/GITHUB_TEAM_GUIDE.md`
- คู่มือ Deploy ฟรี & รัน SQL Migration v2: `docs/DEPLOY_GUIDE.md`
- คู่มือพรีเซนต์และแก้โค้ดหน้างานโดยไม่ใช้ AI: `docs/PRESENT_CHEATSHEET.md`

---

# BLUEPRINT v3 — Full 6-Skill + Session Learning + Responsive Phone/iPad Spec

> **สถานะ**: เสร็จสมบูรณ์แล้ว (ดูสรุปส่งต่อเพื่อนที่ `docs/FRONTEND_HANDOFF_V3.md`)

## 6. ประวัติการแก้ไข (Changelog — แก้อะไร & ทำไมถึงแก้)

| เวอร์ชัน | สิ่งที่เปลี่ยนแปลง | เหตุผลที่แก้ (Why) |
|---|---|---|
| **v1 (`a84bccb`)** | สร้างระบบหลัก 4 ทักษะ (`vocab/grammar/reading/listening`), 4 Units/16 ด่าน, 80 ข้อ, 64 Flashcards, Mini-Mock 16 ข้อ, Listening Lab (Web Speech API), Leaderboard, Supabase + Google Login | วางรากฐาน MVP ที่ใช้งานได้จริง 100% ฟรีทั้ง `localhost` และ Public URL (Vercel + Supabase) |
| **v2 (`535502f`)** | เพิ่ม `/onboarding` (ตั้งวันสอบ `D-xx` + เป้าคะแนน + มินิเทส 10 ข้อ + วงแหวน `ScoreGaugeRadar`), ปรับหน้าแรก `/` เป็น Bento Dashboard สไตล์ Migii × KMITL Orange, เพิ่ม `/theory`, เพิ่ม SQL Migration v2 และคู่มือ `COMPLETE_MANUAL_FROM_ZERO.md` | ปรับหน้าหลักและโฟลว์วัดระดับให้ตรงกับความต้องการของเพื่อน (สไตล์ Migii) โดยยังคงธีม KMITL Orange และระบบเดิมทั้งหมด |
| **v2.5 (`8edc339` โดยเพื่อนบน `frontend`)** | อัปเกรด `src/app/mock/page.tsx` เป็น Mock Exam Suite จับเวลาแยกทักษะ, ล็อกหน้า `/onboarding` ไม่ให้เข้าซ้ำหลังทำจบ, ปรับเมนู Mobile เป็น 6 แท็บ (เอา Leaderboard ออกชั่วคราวเพราะจอเล็กแน่นเกินไป) | เพิ่มความสมจริงของระบบสอบจำลอง และป้องกันผู้ใช้รีเซ็ตแผนวัดระดับโดยไม่ตั้งใจ |
| **v3 (กำลังจะทำ)** | 1) Merge `origin/frontend` (`8edc339`) เข้า `main`<br>2) ขยายเป็น **6 ทักษะเต็มระบบ** (`+speaking`, `+writing`) + Radar 6 แฉก + DB Migration v3<br>3) เพิ่ม Grammar พื้นฐาน (`V. to be & S-V Agreement`, `Pronouns & Articles`, กลยุทธ์ Speaking/Writing) ใน `/theory`<br>4) เพิ่ม **Session เรียนแต่ละ Part (`/practice/[skill]`)** + **Mini-Lesson สั้น 1 นาที** ก่อนทำโจทย์ในทุกด่าน<br>5) คืน **Leaderboard 🏆** และแก้ Responsive มือถือ/iPad ให้ไม่แน่น<br>6) คงการล็อกมินิเทสครั้งแรกของเพื่อนไว้ แต่เพิ่มปุ่มแก้ **วันสอบ/เป้าคะแนน** ในหน้าแรกและ Dashboard | 1) เพื่อนขอเพิ่ม Speaking/Writing ให้ครบแนว TOEIC และขอเพิ่มบทเรียน Grammar `V. to be` + Session เรียนตามคำแนะนำอาจารย์ว่าต้องมีส่วนสอนเนื้อหาด้วย<br>2) แก้ปัญหาเมนูมือถือ/iPad แน่นจนต้องตัด Leaderboard ออก<br>3) เก็บ Mock Exam Suite ของเพื่อนไว้ครบโดยไม่ให้เกิด Conflict |

---

## 7. ขอบเขต Responsive มือถือ / iPad (พักไว้ก่อน — รอ Grill Me รอบถัดไป)

- **ยังไม่ปรับเลย์เอาต์ Mobile / iPad Bottom Bar ในรอบ v3 นี้** (คงโครงสร้าง Mobile/iPad ปัจจุบันจาก `8edc339` ไว้ก่อน เพื่อรอตกลงร่วมกับผู้ใช้ในรอบ Grill Me ถัดไป)
- ในรอบ v3 นี้ให้ **คืนปุ่ม `Leaderboard 🏆` เฉพาะบน Desktop Sidebar และการ์ดหน้าแรก `/`** เท่านั้น ไม่ต้องรื้อโครง Mobile Bottom Nav Bar ของเพื่อน

---

## 8. สเปกทางเทคนิค Blueprint v3 (สำหรับแตก Subagents)

### 8.1 ขั้นตอนที่ 0 (ก่อนแตก Subagents): Merge `origin/frontend`
- รัน `git merge origin/frontend` บน `main` (Fast-forward `535502f..8edc339`, 0 conflict) เพื่อเก็บ `src/app/mock/page.tsx` และ `src/app/onboarding/page.tsx` ของเพื่อนไว้ครบ

### 8.2 Subagent 1 — Backend, DB Schema & State (6-Skill Upgrade)
- **`src/types/index.ts`**:
  - ขยาย `SkillType = "vocab" | "grammar" | "reading" | "listening" | "speaking" | "writing"`
  - เพิ่มฟิลด์เสริมใน `Question`: `questionMode?: "choice" | "speaking" | "writing"`, `speakingTarget?: string`, `writingKeywords?: string[]`, `writingMinWords?: number`, `writingSample?: string`
  - เพิ่ม `LessonStudyGuide` (`titleTh`, `summaryTh`, `bulletPoints: string[]`, `exampleEn`, `exampleTh`) และฟิลด์ `studyGuide?: LessonStudyGuide` ใน `Lesson`
- **`supabase/schema.sql`**:
  - อัปเดต `skill_stats` `CHECK (skill in ('vocab','grammar','reading','listening','speaking','writing'))`
  - เพิ่มบล็อก **Migration v3** ท้ายไฟล์:
    ```sql
    alter table public.skill_stats drop constraint if exists skill_stats_skill_check;
    alter table public.skill_stats add constraint skill_stats_skill_check
      check (skill in ('vocab', 'grammar', 'reading', 'listening', 'speaking', 'writing'));
    ```
- **`src/lib/scoring.ts`**, **`src/lib/storage.ts`**, **`src/context/AppContext.tsx`**:
  - อัปเดต `ALL_SKILLS` และ `SKILL_LABELS_TH` ให้ครบ 6 ทักษะ (`speaking: "การพูด (Speaking)"`, `writing: "การเขียน (Writing)"`)
  - อัปเดต `DEFAULT_APP_STATE`, `loadLocalState`, `loadCloudState`, `mergeGuestIntoCloud`, `completeLesson`, `recordMockAttempt`, `completePlacementTest` ให้รองรับ 6 ทักษะ (Backward-compatible กับข้อมูล 4 ทักษะเดิมใน LocalStorage!)

### 8.3 Subagent 2 — TOEIC Content Engine (v3)
- **`src/data/theory.ts`**: เพิ่ม 4 บทเรียนใหม่ (รวมเป็น 10 บท):
  1. `V. to be & Subject-Verb Agreement` (A2 — ตามคำขอเพื่อน!)
  2. `Pronouns & Articles (a / an / the)` (A2)
  3. `TOEIC Speaking Strategies (Read Aloud & Respond)` (A2+)
  4. `TOEIC Writing Strategies (Sentence & Business Email)` (B1)
- **`src/data/units.ts`**: เพิ่มด่าน `speaking` และ `writing` ในทุก Unit (4 Units × 6 ด่าน = **24 ด่าน**) + ใส่ `studyGuide` (Mini-Lesson สั้น 1 นาที) ให้ครบทุกด่าน!
- **`src/data/questions.ts`**: เพิ่มข้อสอบ **Speaking (20 ข้อ — มี `speakingTarget` สำหรับไมค์ + `choices` สำรอง)** และ **Writing (20 ข้อ — มี `writingKeywords`, `writingMinWords`, `writingSample` + `choices` สำรอง)** รวมเป็น **120 ข้อ**!
- **`src/data/mockExam.ts`**: เพิ่มข้อสอบ `speaking` (2 ข้อ) และ `writing` (2 ข้อ) แบบ Multiple-Choice รวมเป็น **20 ข้อ** เพื่อให้ Mock Exam Suite ของเพื่อนทดสอบครบ 6 ทักษะ!

### 8.4 Subagent 3 — Frontend UI & Interactive Labs (6-Skill + Responsive)
- **`src/components/SpeakingRecorder.tsx`** (NEW): ไมโครโฟน **Web Speech Recognition API ฟรี 100%** แสดงเสียงที่พูดสด + คำนวณ `% Word Match` + ปุ่มฟังเสียงตัวอย่าง (`speakText`) + ช่องพิมพ์สำรอง (เผื่อเครื่องไม่มีไมค์)
- **`src/components/WritingBox.tsx`** (NEW): กล่องเขียนประโยค/อีเมล ตรวจคำบังคับ (`writingKeywords`) + จำนวนคำ (`writingMinWords`) + ปุ่มดูเฉลยตัวอย่าง (`writingSample`)
- **`src/components/RadarChart.tsx`** & **`src/components/ScoreGaugeRadar.tsx`**: อัปเกรดเป็น **กราฟเรดาร์ 6 แฉก** (มุม `-90, -30, 30, 90, 150, 210` องศา) สวยสมดุลไม่ทับกัน
- **`src/app/practice/[skill]/page.tsx`** (NEW): **หน้าเลือก Session / Part ของแต่ละทักษะ** แสดงบททฤษฎีที่เกี่ยวข้อง + รายการด่านทั้งหมดของทักษะนั้น (Unit 1–4) พร้อมดาวและความคืบหน้า
- **`src/app/learn/[lessonId]/page.tsx`**: เพิ่มขั้นตอน **Mini-Lesson สั้น 1 นาที** (อ่าน `lesson.studyGuide` ก่อนกด "เข้าใจแล้ว เริ่มฝึก 5 ข้อ!") + รองรับ `SpeakingRecorder` และ `WritingBox` ในด่าน Speaking/Writing
- **`src/app/page.tsx`** & **`src/components/Navbar.tsx`**:
  - ปรับปุ่มการฝึกอบรมเป็น **6 ทักษะ** กดแล้วเข้า `/practice/[skill]`
  - คืน **Leaderboard 🏆** บน Desktop Sidebar และการ์ดหน้าแรก `/` (**ยังไม่แก้ Mobile/iPad Bottom Bar — คงของเดิมไว้รอ Grill Me รอบถัดไป**)
  - คงการล็อก `/onboarding` ของเพื่อนไว้ แต่เพิ่มปุ่ม/Modal เล็กๆ แก้ **วันสอบ (`D-xx`) / เป้าคะแนน** บนหน้าแรก & `/dashboard`
- **`src/app/mock/page.tsx`**: อัปเดต `ALL_SKILLS`, `SECONDS_PER_SKILL`, `SKILL_META` ใน Mock Suite ของเพื่อนให้รองรับ 6 ทักษะครบถ้วน (เก็บฟีเจอร์ Mock Suite ของเพื่อนไว้ 100%!)

### 8.5 Verification & Git Sync (หลัง Subagents เสร็จ)
- อัปเดต Changelog ใน `docs/GITHUB_TEAM_GUIDE.md`, `docs/PRESENT_CHEATSHEET.md`, `docs/COMPLETE_MANUAL_FROM_ZERO.md`
- รัน `npm run build` ตรวจสอบผ่าน 100% ทุกเส้นทาง
- Commit & Push Sync ทั้ง 3 Branch (`main`, `backend`, `frontend`) เพื่อให้เว็บจริงอัปเดตและเพื่อน `git pull origin frontend` ได้โดยไม่ชนกัน

### 8.6 แพตช์ v3.1 (แก้บั๊กไมค์ + เพิ่มคำศัพท์ระดับ A1)
- **แก้อะไร**:
  1. `src/components/SpeakingRecorder.tsx`: เรียก `navigator.mediaDevices.getUserMedia({ audio: true })` ก่อน `recognition.start()` และแยกข้อความแจ้งเตือนตาม `event.error` (`not-allowed`, `audio-capture`, `no-speech`, `network`)
  2. `src/types/index.ts`, `src/data/flashcards.ts`, `src/app/flashcards/page.tsx`: เพิ่มระดับ **`A1`** (20 คำพื้นฐาน รวมเป็น **84 คำ**: `A1 → A2 → A2+ → B1 → B1+`) พร้อมแท็บกรอง `A1 (เริ่มต้น)`
  3. `src/app/page.tsx`: แก้ข้อความการ์ดข้อสอบ `16 ข้อ` → `20 ข้อ`
- **แก้ทำไม**: ให้ป๊อปอัพขอสิทธิ์ไมโครโฟนเด้งชัดเจนบนเบราว์เซอร์และแจ้งสาเหตุ error ตรงจุด + ให้ผู้เรียนไต่ระดับคำศัพท์จากง่ายสุด (`A1`) ขึ้นไปอย่างเป็นธรรมชาติ

### 8.7 แพตช์ v3.2 (Epic 3D Splash Screen — โลโก้ตราพระมหามงกุฎ สจล. 3D — Merge ขึ้น `main` แล้ว)
- **สิ่งที่เพิ่ม / แก้ไข** (เฉพาะฝั่ง Frontend UI & Assets):
  1. `public/kmitl-logo.jpg`: ภาพตราพระมหามงกุฎ สจล. สำหรับใช้ทำเท็กซ์เจอร์เหรียญ 3D และโลโก้บน Navbar
  2. แพ็กเกจ `three` (และ `@types/three`): เอ็นจิน WebGL 3D สำหรับเรนเดอร์โลโก้แบบเรียลไทม์ 60 FPS (`512×512` face / `256×256` bump / `pixelRatio ≤ 1.5` / `110` particles)
  3. `src/components/SplashLogo3D.tsx` (NEW): เหรียญตราพระมหามงกุฎ สจล. แบบ 3D สร้าง Procedural Embossed Bump Map + วงแหวน Orbital Rings 2 ชั้น + ลูกแก้วพลังงาน 6 ดวง + อนุภาค 3D โทนส้ม KMITL–ทอง–ครีม พร้อม callback `onReady` และ CSS Fallback เมื่อเครื่องไม่รองรับ WebGL
  4. `src/components/SplashScreen.tsx` (NEW): หน้า Splash Intro แบบ **Zero-Flash** (เปิดม่านโทน `#120D0A` ตั้งแต่เฟรม 0 ไม่แวบเห็น `/onboarding` ก่อน) + รอ `onReady` ค่อยเริ่มไทม์ไลน์ ~4.25 วินาที (`enter 1.45s → hold 2.05s → exit 0.75s` สว่างจางเข้า `#FFFBF7`), ชื่อ **`KMITL TOEIC & ExitExam`**, เล่นทุกครั้งที่เปิดเว็บใหม่หรือกด F5 แต่ไม่โผล่ซ้ำเวลาเปลี่ยนหน้าในเว็บ, พร้อมปุ่ม **`ข้าม (Skip)`** / กด `Esc`
  5. `src/app/layout.tsx`: ติดตั้ง `<SplashScreen />` ภายใน `<AppProvider>` เหนือ `<Navbar />`
  6. `src/components/Navbar.tsx`: เปลี่ยนโลโก้บน Desktop Sidebar และ Mobile Top Status Bar เป็นตราพระมหามงกุฎ สจล. กรอบวงกลม (นำปุ่ม Replay ออกจาก Sidebar ตามคำขอ — ใช้กด F5 เพื่อดูซ้ำแทน; ไม่แตะต้อง Mobile Bottom Navigation Bar 6 แท็บเดิม)
  7. `src/app/globals.css`: เพิ่ม CSS keyframes สำหรับแอนิเมชัน Splash Screen และโหมด Fallback
  8. `docs/USER_GUIDE_FROM_ZERO.md` (NEW): คู่มือการใช้งานเว็บฉบับภาษาคนเริ่มจาก 0 อธิบายทุกหน้าและวิธีเล่นครบทุกโหมด
- **เหตุผลที่ทำ (Why)**: ยกระดับ First Impression ตอนเปิดตัวเว็บและตอนพรีเซนต์หน้าห้องด้วยแอนิเมชันตรา สจล. 3D ที่ลื่น 60 FPS ไม่หน่วง ไม่แวบหน้าอื่น และคุมโทนส้ม-ทอง-ครีมกลมกลืนกับเว็บหลัก
- **ยืนยันความปลอดภัยของ Contract**: **ไม่มีการแก้ไขไฟล์ Backend / DB / Protected Contract ใดๆ** (`src/types/`, `src/lib/`, `src/data/`, `src/app/api/`, `src/context/`, `supabase/` ถูกคงไว้เดิม 100%)

