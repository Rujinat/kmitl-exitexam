# สรุปส่งต่อเพื่อนฝั่ง Frontend (Handoff v3 — อ่านก่อนแก้งานต่อ!)

> **สรุปสั้นๆ:** Merge งานจาก commit `8edc339` ของเพื่อนเข้า `main` เรียบร้อยแล้ว (**เก็บ Mock Exam Suite และการล็อกหน้า `/onboarding` ไว้ครบ 100%**) และอัปเกรดระบบเป็น **Blueprint v3 (ครบ 6 ทักษะ + Session เรียนก่อนทำโจทย์ + ทฤษฎี `V. to be`)** พร้อม Sync ลงทั้ง 3 Branch (`main`, `backend`, `frontend`) แล้ว

---

## 1. สิ่งที่แก้เพิ่มใน v3 และเหตุผล (Why)

| หมวด | สิ่งที่แก้ / เพิ่ม | ทำไมถึงแก้ |
|---|---|---|
| **Merge `8edc339`** | เก็บ `src/app/mock/page.tsx` (Mock Exam Suite) และล็อก `/onboarding` ของเพื่อนไว้ครบ | รักษางานเพื่อนและไม่ให้เกิด Conflict |
| **Backend & DB (6 ทักษะ)** | ขยาย `SkillType` เพิ่ม **`speaking`** และ **`writing`** ใน `src/types/`, `src/lib/scoring.ts`, `src/lib/storage.ts`, `src/context/AppContext.tsx`, `supabase/schema.sql` (+ Migration v3) | เพื่อนขอเพิ่ม Speaking & Writing ให้ครบทุกพาร์ท TOEIC |
| **เนื้อหาใหม่ (`src/data/`)** | - `theory.ts`: เพิ่ม **4 บทใหม่** (`V. to be & S-V Agreement`, `Pronouns & Articles`, `Speaking Strategies`, `Writing Strategies`) รวม **10 บท**<br>- `units.ts`: เพิ่มด่าน `speaking` (`u*-l5`) และ `writing` (`u*-l6`) ทุก Unit (**24 ด่าน**) + ใส่ **`studyGuide` (Mini-Lesson 1 นาที)** ครบทุก 24 ด่าน<br>- `questions.ts`: เพิ่มข้อสอบ Speaking 20 ข้อ + Writing 20 ข้อ (รวม **120 ข้อ**)<br>- `mockExam.ts`: เพิ่ม Speaking 2 ข้อ + Writing 2 ข้อ (รวม **20 ข้อ**) | ตรงตามคำขอเพื่อนเรื่อง `V. to be` และคำแนะนำอาจารย์ที่ต้องการให้มี **Session สอนเนื้อหา** ก่อนทำข้อสอบ |
| **Radar 6 แฉก** | อัปเกรด `RadarChart.tsx` และ `ScoreGaugeRadar.tsx` เป็นกราฟหกเหลี่ยม 6 ทักษะ | รองรับข้อมูลทั้ง 6 ทักษะครบถ้วน |
| **Leaderboard & Edit Plan** | คืน **`Leaderboard 🏆`** เฉพาะบน **Desktop Sidebar** และ **การ์ดหน้าแรก `/`** + เพิ่ม Modal แก้ **วันสอบ / เป้าคะแนน** บน `/` และ `/dashboard` | ให้โชว์แข่งคะแนนสดตอนพรีเซนต์ได้ และยังแก้วันสอบ/เป้าคะแนนได้โดยไม่ปลดล็อก `/onboarding` ซ้ำ |
| **Mobile / iPad Bottom Bar** | **ยังไม่ได้แก้!** คงเมนู 6 แท็บของเพื่อนจาก `8edc339` ไว้เป๊ะๆ | รอคุย **Grill Me** เรื่องเลย์เอาต์มือถือ/iPad แยกรอบถัดไป |

---

## 2. หน้าที่เพื่อน "ยังไม่ได้ทำ / มีแค่ UI จำลองเบื้องต้น" (เอาไปออกแบบสวยต่อได้เลย!)

| ไฟล์ / หน้า | สถานะตอนนี้ | สิ่งที่เพื่อนช่วยออกแบบ/แต่งสวยเพิ่มได้ |
|---|---|---|
| `src/components/SpeakingRecorder.tsx` | **Starter UI (ใช้งานจริงได้แล้ว)** — อัดเสียงผ่านไมค์ (Web Speech Recognition ฟรี) + เทียบ `% Word Match` + ช่องพิมพ์สำรอง | ปรับดีไซน์ปุ่มไมค์, แอนิเมชันคลื่นเสียง, การไฮไลต์คำถูก/ผิด |
| `src/components/WritingBox.tsx` | **Starter UI (ใช้งานจริงได้แล้ว)** — ช่องเขียนตอบ + นับคำสด + Keyword Chips + เฉลยตัวอย่าง | ปรับสไตล์กล่องพิมพ์, แถบ Progress จำนวนคำ, ตัวอย่างอีเมล |
| `src/app/practice/[skill]/page.tsx` | **Starter UI (ใช้งานจริงได้แล้ว)** — หน้าเลือก **Session / Part** ของแต่ละทักษะ + แสดงทฤษฎีที่เกี่ยวข้อง + รายการด่าน Unit 1–4 | ปรับเลย์เอาต์การ์ดแต่ละ Session/Unit ให้สวยเข้าสไตล์แอป |
| `src/app/learn/[lessonId]/page.tsx` (ช่วง Mini-Lesson) | **Starter UI** — การ์ดสรุปบทเรียนย่อ 1 นาที (`lesson.studyGuide`) ก่อนเริ่มทำข้อสอบ | แต่งหน้าการ์ดสอนให้ดูน่าอ่านเหมือนคอร์สเรียน |
| Modal แก้วันสอบ/เป้าคะแนน ใน `src/app/page.tsx` & `src/app/dashboard/page.tsx` | **Starter UI** — ป๊อปอัปเล็กๆ แก้ `examDate` / `targetScore` / `dailyGoalQuestions` | ปรับดีไซน์ป๊อปอัปให้เข้าธีม |
| `src/components/Navbar.tsx` (ส่วน Mobile/iPad) | **รอ Grill Me รอบถัดไป** | อย่าเพิ่งรื้อจนกว่าจะคุยสรุปเลย์เอาต์มือถือ/iPad ด้วยกัน |

*(ส่วน `src/app/mock/page.tsx` ของเพื่อนถูกเก็บไว้ครบ 100% — แค่ขยายให้รองรับ `speaking` และ `writing` เพิ่มเติมเท่านั้น)*

---

## 3. สิ่งที่เพื่อนต้องรันก่อนเริ่มแก้ต่อ

```powershell
git checkout frontend
git pull origin frontend
npm install
npm run dev
```

*(กติกาเดิม: แก้เฉพาะบน branch **`frontend`**, ห้ามแก้ไฟล์ใน `src/types/`, `src/lib/`, `src/data/`, `src/context/`, `src/app/api/`, `supabase/` แล้วเปิด PR เข้า `main` เหมือนเดิมครับ)*

---

## 4. อัปเดตเพิ่ม v3.1 (หลังเทสจริง)
- **`SpeakingRecorder.tsx`**: เพิ่ม `getUserMedia({ audio: true })` ก่อนเปิดไมค์ เพื่อให้เบราว์เซอร์เด้งป๊อปอัพขออนุญาตชัดเจน + แยก error ภาษาไทยตรงจุด (กรณีไมค์ถูกบล็อก / ไม่มีไมค์ / Brave บล็อกบริการรับเสียง / ไม่ได้ยินเสียง)
- **`flashcards.ts` + `/flashcards`**: เพิ่มระดับ **`A1 (เริ่มต้น)`** 20 คำพื้นฐานไว้ชุดแรก (รวม **84 คำ**: `A1 → A2 → A2+ → B1 → B1+`)
- **`page.tsx`**: แก้ข้อความการ์ดข้อสอบ `Mini-Mock จับเวลา 16 ข้อ` → `20 ข้อ`

---

## 5. อัปเดตเพิ่ม v3.2 (หน้า 3D Splash Intro — Merge เข้า `main` และ Sync 3 Branch แล้ว)

PM เพิ่มหน้า **3D Splash Intro โลโก้ตราพระมหามงกุฎ สจล.** บน `frontend` และ Merge Sync ขึ้นทั้ง 3 Branch (`main`, `backend`, `frontend`) เรียบร้อยแล้ว เพื่อให้เปิดเว็บและพรีเซนต์หน้าห้องได้อลังการยิ่งขึ้น

### ไฟล์ที่เพิ่ม / แก้ไขในรอบ v3.2
- **เพิ่มใหม่**:
  - `public/kmitl-logo.jpg` — รูปตราพระมหามงกุฎ สจล. (ตัด Mask วงกลมลบขอบตารางหมากรุกอัตโนมัติ)
  - `src/components/SplashLogo3D.tsx` — เหรียญตรา 3D ด้วย Three.js ปรับจูนลื่น 60 FPS (`512×512` face / `256×256` bump / `110` particles / `pixelRatio ≤ 1.5`) + วงแหวนโคจร 2 ชั้น + ลูกแก้ว 6 ทักษะ + มี CSS Fallback เมื่อไม่มี WebGL
  - `src/components/SplashScreen.tsx` — Overlay Intro แบบ **Zero-Flash** (ปิดม่านโทน Warm Obsidian `#120D0A` ตั้งแต่เฟรม 0 ไม่แวบเห็น `/onboarding` ก่อน) + รอ 3D พร้อม (`onReady`) ค่อยนับเวลา **~4.25 วินาที** + ชื่อ **`KMITL TOEIC & ExitExam`** + สว่างจางเข้า `#FFFBF7` + กด **F5 รีเฟรช** เพื่อดูซ้ำได้ทันที (และไม่โผล่ซ้ำตอนเปลี่ยนหน้าในเว็บ) + ปุ่ม `ข้าม (Skip)` / `Esc`
  - `docs/USER_GUIDE_FROM_ZERO.md` — คู่มืออ่านง่ายเริ่มจาก 0 อธิบายว่าเว็บมีฟีเจอร์อะไรบ้างและเล่นยังไง
  - เพิ่ม dependency `three` (และ `@types/three`) ใน `package.json` — **เพื่อนอย่าลืมรัน `npm install` หลัง `git pull origin frontend` นะครับ!**
- **แก้ไข**:
  - `src/app/layout.tsx` — วาง `<SplashScreen />` ภายใน `<AppProvider>` เหนือ `<Navbar />`
  - `src/components/Navbar.tsx` — เปลี่ยนไอคอนหมวกรับปริญญาที่หัว Desktop Sidebar และ Mobile Top Status Bar เป็นรูปตรา สจล. กรอบวงกลม (ไม่มีปุ่ม Replay แยก — กด F5 ดูซ้ำได้เลย)
  - `src/app/globals.css` — เพิ่ม keyframes สำหรับ Splash Screen และ Fallback

### ยืนยันสิ่งที่ไม่ได้แตะต้อง (Zero Conflict Guard)
- **ไม่แตะต้องไฟล์ Backend / DB / Contract เลยสักไฟล์** (`src/types/`, `src/lib/`, `src/data/`, `src/app/api/`, `src/context/`, `supabase/` คงเดิม 100%)
- **ไม่แตะต้อง Mobile / iPad Bottom Navigation Bar (6 แท็บ)** ใน `src/components/Navbar.tsx` (คงของเพื่อนไว้ 100%)

### จุดที่เพื่อนปรับแต่งเองได้ง่ายๆ (หลัง `git checkout frontend && git pull origin frontend && npm install`)
- **ความยาว Intro & ข้อความชื่อเว็บ**: ปรับได้โดยตรงใน `src/components/SplashScreen.tsx`
- **สีวงแหวน, โทนโลหะ, ขนาดครอป & ความเร็วหมุน 3D**: ปรับทั้งหมดได้ในก้อน `SCENE_CONFIG` ด้านบนของ `src/components/SplashLogo3D.tsx`
- **วิธีเทส**: กด **F5 รีเฟรชหน้าเว็บ** เพื่อชม Intro 3D ใหม่ได้ทันทีทุกครั้ง!
