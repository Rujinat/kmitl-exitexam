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
