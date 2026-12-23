# คู่มือ Git & GitHub สำหรับทีม 2 คน (ฉบับ 3 Branch + คู่มือสำหรับเพื่อน Frontend)

โปรเจกต์นี้ใช้ **3 Branch** เพื่อให้ทีม 2 คนทำงานขนานกันได้ปลอดภัยและไม่เกิด Merge Conflict:
- **`main`** — โค้ดเสถียรพร้อมส่ง/Deploy ขึ้น Vercel (`https://kmitl-exitexam.vercel.app`) **ล็อกสิทธิ์ให้ PM/Backend รีวิวและ Merge คนเดียว**
- **`backend`** (PM / Backend) — แก้เฉพาะ `src/app/api/`, `src/lib/`, `src/data/`, `src/types/`, `src/context/AppContext.tsx`, `supabase/`
- **`frontend`** (เพื่อน Frontend) — แก้เฉพาะ `src/components/`, หน้าเว็บใน `src/app/`, `src/app/globals.css`, `tailwind.config.ts`

> **หมายเหตุสำคัญเรื่องการแก้หน้าเว็บ:** ตราบใดที่เพื่อน push โค้ดขึ้นแค่ branch **`frontend`** เว็บจริงบน Vercel จะ **ยังไม่เปลี่ยน** จนกว่าเพื่อนจะเปิด Pull Request เข้า `main` และคุณ (PM) กด Approve + Merge!

---

## ส่วนที่ 1: คู่มือสำหรับเพื่อนฝั่ง Frontend (อ่านก่อนเริ่มแก้!)

โครงสร้างหน้าเว็บ **Blueprint v2** (หน้าหลักแบบ Bento Dashboard + Onboarding มินิเทส 10 ข้อ + วงแหวน Radar Gauge + หน้าทฤษฎี) ถูกวางโครงที่ทำงานได้จริง 100% ไว้ให้แล้ว เพื่อนสามารถ **ปรับแต่งหรือออกแบบหน้า UI ใหม่หมดได้เต็มที่** โดยที่ฝั่ง Backend ไม่ต้องแก้ตามเลย **ขอแค่ยึดกติกา 2 ข้อด้านล่าง:**

### 1.1 ไฟล์ที่เพื่อนแก้หรือรื้อหน้าตาใหม่ได้เต็มที่ (บน branch `frontend`)
| ไฟล์ | หน้าที่ | ไอเดียปรับสวยเพิ่มได้ |
|---|---|---|
| `src/app/page.tsx` | หน้าหลัก (ป้าย `D-59`, คะแนนประมาณการ, Streak, Daily Goal, เส้นทางเรียน, ปุ่ม 4 ทักษะ, การ์ดเตรียมสอบ) | ปรับเลย์เอาต์, ไอคอน, แบนเนอร์, แอนิเมชัน |
| `src/app/onboarding/page.tsx` | หน้าตั้งวันสอบ + มินิเทส 10 ข้อ + หน้าผลลัพธ์วงแหวน Radar | ปรับสไตล์การ์ด, ตัวเลือกวันสอบ, รูปประกอบ |
| `src/components/ScoreGaugeRadar.tsx` | วงแหวนคะแนน `10→990` ล้อม Radar Chart 4 ทักษะ | ปรับสีวงแหวน, ขนาด, ป้ายธงเป้าหมาย |
| `src/app/theory/page.tsx` | หน้าทฤษฎี & ความรู้พื้นฐาน TOEIC | ปรับสไตล์บทความ / แท็บกรอง |
| `src/components/Navbar.tsx` | เมนูซ้าย (Desktop) + แถบล่าง (Mobile) | ปรับไอคอน, ชื่อเมนู, โลโก้ทีม |
| `src/app/globals.css` & `tailwind.config.ts` | โทนสีส้ม KMITL (`#F26522`) และสไตล์ปุ่ม 3D | ปรับโทนสี, ฟอนต์, เงาการ์ด |
| หน้าอื่นๆ: `learn/[lessonId]/`, `dashboard/`, `flashcards/`, `mistakes/`, `mock/`, `leaderboard/` | หน้าเกมและสถิติทั้งหมด | แต่ง UI ให้เข้าธีมเดียวกันทั้งหมด |

### 1.2 ไฟล์และ Contract ที่ "ห้ามลบ / ห้ามเปลี่ยนชื่อ" (เพื่อให้ต่อ Backend ได้อัตโนมัติ)
ห้ามแก้ไฟล์ใน `src/types/`, `src/lib/`, `src/data/`, `src/app/api/`, `supabase/` และในหน้า Frontend ให้เรียกใช้ข้อมูลผ่าน **`useApp()`** จาก `@/context/AppContext` ดังนี้:
- **อ่านข้อมูล**: `state.profile` (`examDate`, `targetScore`, `dailyGoalQuestions`, `dailyQuestionsDone`, `streakDays`, `totalXp`, `weeklyXp`, `hearts`, `onboardingCompleted`), `state.completedLessons`, `state.skillStats`, `state.mistakes`, `state.knownFlashcards`, `state.mockAttempts`, `state.placementResult`
- **เรียกคำสั่งบันทึก (ซิงค์ LocalStorage + Supabase อัตโนมัติ)**:
  - `updateStudyPlan({ examDate, targetScore, dailyGoalQuestions })`
  - `completePlacementTest(result, newMistakes)` / `skipOnboarding()`
  - `completeLesson(...)` / `recordMockAttempt(...)` / `resolveMistake(questionId)` / `toggleKnownFlashcard(id)`
  - `openAuthModal()` (เปิดหน้าต่าง Login Google / Email)
- **ดึงข้อมูลข้อสอบ/ทฤษฎีจาก `@/data`**: `UNITS`, `QUESTIONS`, `MOCK_QUESTIONS`, `FLASHCARDS`, `PLACEMENT_QUESTIONS`, `THEORY_TOPICS`

---

## ส่วนที่ 2: สิ่งที่เพื่อน (Frontend) ต้องทำในเครื่องครั้งแรก

1. ติดตั้ง **Node.js (LTS)** และ **Git** ในเครื่อง (ถ้ายังไม่มี)
2. เปิด Terminal ในโฟลเดอร์ที่อยากเก็บงาน แล้วรัน:

```powershell
git clone https://github.com/Rujinat/kmitl-exitexam.git
cd kmitl-exitexam
git checkout frontend
npm install
npm run dev
```

3. เปิดเบราว์เซอร์ไปที่ `http://localhost:3000` — เว็บจะขึ้นพร้อมข้อมูลครบทุกไฟล์ทันที!
*(ถ้าต้องการทดสอบต่อ Supabase บนเครื่องเพื่อน ให้คุณส่งไฟล์ `.env.local` ให้เพื่อนทางแชทส่วนตัว ห้ามอัปขึ้น GitHub)*

---

## ส่วนที่ 3: รอบการทำงานประจำวัน (Workflow 3 Branch)

### เวลาเพื่อนแก้หน้าเว็บเสร็จแล้วอยากส่งงาน:
```powershell
git add .
git commit -m "feat(ui): polish home bento layout and onboarding"
git push origin frontend
```
จากนั้นเข้า [github.com/Rujinat/kmitl-exitexam](https://github.com/Rujinat/kmitl-exitexam) → กด **Compare & pull request** → ตั้ง **base: `main`** ← **compare: `frontend`** → กด **Create pull request**

### เวลาคุณ (PM / Backend) ตรวจงานและ Merge:
1. เข้าแท็บ **Pull Requests** → กดดู **Files changed** (เช็กว่าเพื่อนไม่ได้เผลอแก้ไฟล์ Backend)
2. กด **Approve** และ **Merge pull request** → Vercel จะ Auto-deploy ขึ้นเว็บจริงภายใน ~1 นาที!

### ก่อนเริ่มงานวันใหม่ (ดึงโค้ดล่าสุดจาก `main` มาใส่ branch ตัวเองเสมอ!):
```powershell
git pull origin main
```

---

## กฎทอง 3 ข้อสำหรับทีม
1. **ห้ามแก้โค้ดบน `main` ตรงๆ** — ให้แก้ใน `backend` หรือ `frontend` แล้วเปิด PR เข้า `main`
2. **ห้ามอัปโหลดไฟล์ `.env.local` ขึ้น GitHub** — ระบบ `.gitignore` บล็อกไว้ให้แล้ว
3. **Commit บ่อยๆ พร้อมข้อความสั้นๆ ชัดเจน** เช่น `feat(ui): ...`, `fix(onboarding): ...`, `content: add theory notes`

---

## บันทึกการเปลี่ยนแปลง (Changelog — เขียนต่อท้ายไม่ลบของเดิม)

- **v1 (`a84bccb`)**: สร้างระบบเริ่มต้น 4 ทักษะ (`vocab/grammar/reading/listening`), 16 ด่าน, 80 ข้อ, 64 Flashcards, Supabase + Google Login, Deploy Vercel
- **v2 (`535502f`)**: เพิ่ม `/onboarding` (วันสอบ `D-xx` + มินิเทส 10 ข้อ + วงแหวน Radar), ปรับหน้าแรก `/` เป็น Bento Dashboard สไตล์ Migii × KMITL, เพิ่ม `/theory`, Migration v2 และคู่มือเริ่มจาก 0
- **v2.5 (`8edc339` โดยเพื่อน on `frontend`)**: อัปเกรด `src/app/mock/page.tsx` เป็น Mock Exam Suite, ล็อกไม่ให้เข้าหน้า `/onboarding` ซ้ำหลังทำจบ, ปรับ Mobile Bottom Bar เป็น 6 แท็บ (นำ Leaderboard ออกจากเมนูชั่วคราว)
- **v3 (ปัจจุบัน)**:
  - **แก้อะไร**: Merge `8edc339` เข้า `main`, ขยายเป็น **6 ทักษะเต็มระบบ** (`+speaking`, `+writing`), เพิ่ม Migration v3 ใน `supabase/schema.sql`, อัปเกรด Radar 6 แฉก, เพิ่ม `V. to be` + Pronouns/Articles + Speaking/Writing ใน `theory.ts` (รวม 10 บท), เพิ่ม `studyGuide` ครบ **24 ด่าน (120 ข้อ)** + Mock **20 ข้อ**, สร้าง `SpeakingRecorder`, `WritingBox`, หน้าเลือก Session `/practice/[skill]`, Mini-Lesson 1 นาทีใน `/learn/[lessonId]`, คืน `Leaderboard 🏆` บน **Desktop Sidebar & หน้าแรก `/`**, และเพิ่มปุ่มแก้วันสอบ/เป้าคะแนนบน `/` & `/dashboard` (**ยังไม่แก้ Mobile/iPad Bottom Bar — รอ Grill Me รอบถัดไป**)
  - **แก้ทำไม**: เพื่อตอบโจทย์คำขอเพื่อน (Speaking/Writing, `V. to be`, Session เรียนก่อนทำข้อสอบตามที่อาจารย์แนะนำ), รักษา Mock Exam Suite ของเพื่อนไว้ครบ, และให้ทีมมี UI Starter ที่ทำงานจริง 100% ไปแต่งสวยต่อได้ทันที (ดูรายละเอียดส่งต่อเพื่อนที่ `docs/FRONTEND_HANDOFF_V3.md`)
- **v3.1 (`22fdef8`)**: แก้บั๊กไมค์ใน `SpeakingRecorder.tsx` (`getUserMedia` + แยก error ภาษาไทย), เพิ่มคำศัพท์ระดับ **`A1 (เริ่มต้น)`** 20 คำ (รวม **84 คำ**), แก้ป้าย Mock หน้าแรก `16 → 20 ข้อ`
- **v3.2 (ปัจจุบัน — Merge เข้า `main` และ Sync 3 Branch แล้ว)**:
  - **แก้อะไร**: เพิ่มหน้าเปิดตัว **3D KMITL Royal Seal Splash Screen** ด้วย Three.js (`SplashLogo3D.tsx`, `SplashScreen.tsx`, `public/kmitl-logo.jpg`, `layout.tsx`, `globals.css`) ปรับจูนลื่น 60 FPS แบบ Zero-Flash ~4.25 วิ, ชื่อ **`KMITL TOEIC & ExitExam`**, เล่นซ้ำเมื่อกด F5 (ไม่เด้งซ้ำตอนเปลี่ยนหน้าในเว็บ), เปลี่ยนโลโก้บน `Navbar.tsx` เป็นตรา สจล. วงกลม (ไม่แตะ Mobile Bottom Bar 6 แท็บเดิม), เพิ่มคู่มือใช้งานภาษาคน `docs/USER_GUIDE_FROM_ZERO.md`, และเพิ่มแพ็กเกจ `three` ใน `package.json` (**เพื่อนต้องรัน `npm install` หลัง `git pull origin frontend`**)
  - **แก้ทำไม**: เพิ่ม First Impression สวยอลังการสำหรับพรีเซนต์และใช้งานจริง โดยไม่แตะต้องไฟล์ Backend/DB เลยแม้แต่ไฟล์เดียว
