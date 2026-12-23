# คู่มือฉบับสมบูรณ์เริ่มจาก 0 — KMITL TOEIC Quest (A2 → Exit Exam)

> **คู่มือเล่มนี้เขียนขึ้นสำหรับคุณ (PM + Backend) และเพื่อน (Frontend) ที่เริ่มต้นสร้างเว็บจากศูนย์**
> อ่านจบเล่มนี้คุณจะเข้าใจตั้งแต่พื้นฐานว่าเว็บทำงานยังไง, ทำไมเราถึงเลือกเครื่องมือแต่ละตัว, ทุกไฟล์ในโปรเจกต์ทำหน้าที่อะไร, สูตรคณิตศาสตร์ทุกสูตรคิดยังไง, ฐานข้อมูลและระบบ Login ปลอดภัยยังไง, ไปจนถึงวิธีตอบคำถามอาจารย์และแก้โค้ดสดหน้างานโดยไม่ต้องพึ่ง AI!

---

## สารบัญ
1. [บทที่ 1: ปูพื้นฐานเว็บแอปพลิเคชันจาก 0 (Web Dev 101)](#บทที่-1-ปูพื้นฐานเว็บแอปพลิเคชันจาก-0-web-dev-101)
2. [บทที่ 2: ทำไมถึงเลือก Tech Stack ชุดนี้? (เปรียบเทียบทุกตัว)](#บทที่-2-ทำไมถึงเลือก-tech-stack-ชุดนี้-เปรียบเทียบทุกตัว)
3. [บทที่ 3: สถาปัตยกรรมระบบ & เส้นทางไหลของข้อมูล (Architecture & Data Flows)](#บทที่-3-สถาปัตยกรรมระบบ--เส้นทางไหลของข้อมูล-architecture--data-flows)
4. [บทที่ 4: เจาะลึกทุกไฟล์ทั้งโปรเจกต์แบบไฟล์ต่อไฟล์ (Complete File Map)](#บทที่-4-เจาะลึกทุกไฟล์ทั้งโปรเจกต์แบบไฟล์ต่อไฟล์-complete-file-map)
5. [บทที่ 5: เจาะลึกฐานข้อมูล Supabase PostgreSQL (5 ตาราง + RLS + Trigger + Migration v2)](#บทที่-5-เจาะลึกฐานข้อมูล-supabase-postgresql-5-ตาราง--rls--trigger--migration-v2)
6. [บทที่ 6: เจาะลึกสูตรคณิตศาสตร์และอัลกอริทึมทั้งหมดในระบบ](#บทที่-6-เจาะลึกสูตรคณิตศาสตร์และอัลกอริทึมทั้งหมดในระบบ)
7. [บทที่ 7: เจาะลึก Git & GitHub แบบ 3 Branch สำหรับทีม 2 คน](#บทที่-7-เจาะลึก-git--github-แบบ-3-branch-สำหรับทีม-2-คน)
8. [บทที่ 8: คู่มือซ้อมพรีเซนต์ — 20 คำถามยอดฮิตที่อาจารย์ชอบถาม + แนวคำตอบ](#บทที่-8-คู่มือซ้อมพรีเซนต์--20-คำถามยอดฮิตที่อาจารย์ชอบถาม--แนวคำตอบ)
9. [บทที่ 9: คู่มือแก้โค้ดสดหน้างาน 10 โจทย์ (Live Coding โดยไม่ใช้ AI)](#บทที่-9-คู่มือแก้โค้ดสดหน้างาน-10-โจทย์-live-coding-โดยไม่ใช้-ai)

---

# บทที่ 1: ปูพื้นฐานเว็บแอปพลิเคชันจาก 0 (Web Dev 101)

เพื่อให้เข้าใจภาพรวมทั้งหมดใน 2 นาที ลองเปรียบเทียบเว็บแอป **KMITL TOEIC Quest** เป็น **"ร้านอาหาร 1 ร้าน"**:

| ส่วนประกอบของเว็บ | เปรียบเทียบกับร้านอาหาร | ในโปรเจกต์ของเราคืออะไร? |
|---|---|---|
| **Frontend (หน้าบ้าน)** | โต๊ะอาหาร เมนู จานชาม การตกแต่งร้านที่ลูกค้ามองเห็นและกดใช้งาน | หน้าเว็บ React + Tailwind CSS ใน `src/app/` และ `src/components/` |
| **Backend (หลังบ้าน)** | ห้องครัวและเชฟที่รับออเดอร์ คิดคำนวณ ตรวจสอบสิทธิ์ แล้วส่งของกลับไปให้หน้าบ้าน | API Routes ใน `src/app/api/` + ลอจิกใน `src/lib/` + `src/context/` |
| **Database (ฐานข้อมูล)** | ตู้เย็นและสมุดบัญชีที่เก็บวัตถุดิบและประวัติลูกค้าไว้ถาวร (ปิดร้านก็ไม่หาย) | **Supabase (PostgreSQL)** ที่สร้างจาก `supabase/schema.sql` |
| **Auth (ระบบยืนยันตัวตน)** | บัตรสมาชิก / รปภ. ที่ตรวจว่าลูกค้าคนนี้คือใคร มีสิทธิ์แก้ข้อมูลช่องไหน | **Supabase Auth** (Google OAuth 1 คลิก + Email/Password) |
| **Hosting (เซิร์ฟเวอร์ฝากเว็บ)** | ตัวอาคารและที่ตั้งร้านที่เปิดให้คนทั่วโลกเดินเข้ามาได้ตลอด 24 ชม. | **Vercel** (`https://kmitl-exitexam.vercel.app`) |
| **LocalStorage (ความจำในเครื่อง)** | กระดาษโน้ตที่ลูกค้าจดไว้เองในกระเป๋า (เปลี่ยนเครื่องจะไม่ตามไป) | ระบบเก็บแต้ม **โหมด Guest** ใน `src/lib/storage.ts` |

### คำศัพท์เทคนิค 12 คำที่อาจารย์ชอบถาม (จำไว้ใช้ตอบได้เลย!)
1. **Client (Browser)**: โปรแกรมเปิดเว็บในเครื่องผู้ใช้ (Chrome, Safari, Edge)
2. **Server**: เครื่องคอมพิวเตอร์บนคลาวด์ (Vercel / Supabase) ที่รอรับคำขอและส่งหน้าเว็บ/ข้อมูลกลับมา
3. **API (Application Programming Interface)**: ช่องทางสื่อสารระหว่างหน้าบ้านกับหลังบ้าน เช่น หน้าเว็บขอ `GET /api/leaderboard?mode=weekly` เพื่อขออันดับ 25 คนแรก
4. **JSON**: รูปแบบข้อความมาตรฐานที่ใช้ส่งข้อมูลระหว่าง Frontend ↔ Backend เช่น `{"totalXp": 120, "streakDays": 3}`
5. **State (สถานะ)**: ข้อมูลปัจจุบันที่หน้าเว็บกำลังถืออยู่ เช่น คะแนน XP ปัจจุบัน, ข้อที่กำลังทำอยู่, หัวใจที่เหลือ
6. **Component**: ชิ้นส่วน UI ที่สร้างแยกไว้แล้วนำกลับมาใช้ซ้ำได้หลายหน้า เช่น `Navbar`, `ListeningPlayer`, `RadarChart`
7. **Route (เส้นทาง URL)**: ที่อยู่ของแต่ละหน้า เช่น `/` (หน้าแรก), `/onboarding` (ตั้งวันสอบและมินิเทส), `/learn/u1-l1` (ด่านที่ 1)
8. **Dynamic Route (`[lessonId]`)**: หน้าแม่แบบ 1 ไฟล์ (`src/app/learn/[lessonId]/page.tsx`) แต่เปิดได้ทั้ง 16 ด่าน แค่เปลี่ยนชื่อท้าย URL (`/learn/u1-l1` ถึง `/learn/u4-l4`)
9. **OAuth (Google Login)**: ระบบฝาก Google ช่วยยืนยันตัวตนให้ เว็บเราจึง **ไม่ต้องเก็บรหัสผ่าน Gmail ของผู้ใช้เลย** (ปลอดภัยสูงมาก)
10. **RLS (Row Level Security)**: กฎความปลอดภัยระดับ "แถว" ในฐานข้อมูล PostgreSQL ที่บังคับว่า `auth.uid() = user_id` (ใครก็แก้คะแนนคนอื่นไม่ได้!)
11. **Environment Variables (`.env.local`)**: ไฟล์เก็บกุญแจเชื่อมต่อลับ (เช่น URL และ Key ของ Supabase) ที่ **ห้ามอัปขึ้น GitHub เด็ดขาด** (`.gitignore` บล็อกไว้แล้ว)
12. **Build (`npm run build`)**: ขั้นตอนแปลงโค้ด TypeScript/React ทั้งหมดให้กลายเป็นเว็บที่พร้อมเปิดจริงและตรวจสอบ Error ทั้งระบบก่อนขึ้น Vercel

---

# บทที่ 2: ทำไมถึงเลือก Tech Stack ชุดนี้? (เปรียบเทียบทุกตัว)

คำถามคลาสสิกที่อาจารย์แทบทุกวิชาจะถามคือ **"ทำไมถึงเลือกใช้เทคโนโลยีพวกนี้ ไม่ใช้อันอื่น?"** ตารางนี้คือคำตอบที่ครบและมีเหตุผลเชิงวิศวกรรม:

### 1. ทำไมใช้ **Next.js 15 (App Router)** แทน HTML/CSS/JS ล้วน หรือแยก React + Express?
- **ข้อดีของ Next.js**:
  - ทำได้ทั้ง **Frontend และ Backend API ในโปรเจกต์เดียว** (ลดความซับซ้อนสำหรับทีม 2 คนที่ไม่เคยทำเว็บมาก่อน)
  - มี **File-based Routing**: สร้างไฟล์ `src/app/theory/page.tsx` ได้หน้า `/theory` ทันที ไม่ต้องตั้งค่า Router เอง
  - รันบน `localhost:3000` ส่งอาจารย์ง่ายมาก (`npm run dev` คำสั่งเดียว) และ Deploy ขึ้น Vercel ฟรีใน 2 นาที
- **ทำไมไม่ใช้ HTML/CSS/JS ล้วน?**: พอมี 9 หน้า, ระบบ Login, ระบบเก็บข้อมูล Cloud และ Quiz 80+ ข้อ โค้ด JS ล้วนจะพันกันยุ่งเหยิงและแบ่งงาน 2 คนยากมาก
- **ทำไมไม่แยก React + Node/Express 2 โปรเจกต์?**: ต้องเช่า/Deploy 2 เซิร์ฟเวอร์ (ฝั่ง Backend ฟรีอย่าง Render มักหลับหลัง 15 นาทีทำให้เปิดเว็บช้าตอนพรีเซนต์!) แต่ Next.js + Vercel + Supabase ตื่นตลอดเวลาและฟรี 100%

### 2. ทำไมใช้ **TypeScript** แทน JavaScript ธรรมดา?
- TypeScript บังคับให้เรากำหนด **"สัญญาข้อมูลกลาง"** ในไฟล์ `src/types/index.ts`
- เมื่อคุณ (Backend) กับเพื่อน (Frontend) ทำงานแยกคนละ Branch ถ้าเพื่อนพิมพ์ชื่อตัวแปรผิด (เช่น `totalXP` แทน `totalXp`) ระบบจะฟ้อง Error สีแดงทันทีตั้งแต่ยังไม่รันเว็บ ช่วยลดบั๊กเวลาเอาโค้ดมารวมกันได้มหาศาล

### 3. ทำไมใช้ **Tailwind CSS** แทนเขียนไฟล์ CSS ยาวๆ?
- เขียนสไตล์ตรงแท็ก HTML ได้เลย เช่น `bg-[#F26522] rounded-2xl font-bold` ทำให้แก้สี/ขนาดปุ่มสดหน้างานตอนพรีเซนต์เสร็จใน 5 วินาที โดยไม่ต้องไล่หาว่าคลาสนี้ซ่อนอยู่ในไฟล์ CSS ไหน
- เรายังสร้างคลาสสำเร็จรูปสไตล์ Duolingo 3D (`btn-3d-orange`, `btn-3d-green`, `card-duo`) ไว้ใน `src/app/globals.css` เพื่อนเรียกใช้ซ้ำได้ทุกหน้า

### 4. ทำไมใช้ **Supabase (PostgreSQL)** แทน Firebase หรือตั้ง MySQL เอง?
- **PostgreSQL (Relational Database)** เหมาะกับข้อมูลการเรียนที่มีความสัมพันธ์ชัด (1 User → หลาย Lesson Progress, 4 Skill Stats, หลาย Mistakes, หลาย Mock Attempts) และเขียนคำสั่งจัดอันดับ `ORDER BY weekly_xp DESC` สำหรับ Leaderboard ได้แม่นยำและเร็วกว่า NoSQL
- **ฟรีจริง**: Free Tier ได้ทั้ง PostgreSQL + Google Login + Email Login + API อัตโนมัติ โดยไม่ต้องผูกบัตรเครดิต
- **Graceful Fallback**: เราออกแบบให้เว็บทำงานได้แม้ไม่มี `.env.local` (สลับไปใช้ LocalStorage + Demo Leaderboard อัตโนมัติ)

### 5. ทำไมใช้ **Web Speech API + Web Audio API** แทนไฟล์ MP3 หรือ API เสียเงิน?
- **Listening Lab (Web Speech API)**: เบราว์เซอร์สมัยใหม่ (Chrome/Edge/Safari) มีเครื่องสังเคราะห์เสียงในตัว ทำให้เปลี่ยนสำเนียง **US (`en-US`) / UK (`en-GB`)** และปรับความเร็ว **`0.8x / 1.0x / 1.2x`** ได้ทันทีแบบไดนามิกโดยไม่ต้องอัดไฟล์ MP3 36+ ไฟล์และ **ฟรี 100% ไม่มีโควต้าหมด**
- **Sound FX (Web Audio API)**: สังเคราะห์คลื่นเสียงติ๊งหน่อง (ถูก), ตึ้ดเบาๆ (ผิด), แฟนแฟร์ชนะด่าน ด้วยโค้ดคณิตศาสตร์ไม่กี่บรรทัดใน `src/lib/sound.ts` โหลดเร็ว 0 มิลลิวินาที

### 6. ทำไมวาด **Radar Chart และ Score Gauge ด้วย Pure SVG** แทนลง Chart Library?
- ไลบรารีกราฟใหญ่ๆ (เช่น Chart.js, Recharts) มักมีปัญหาเรื่อง Responsive / SSR Hydration Error บน Next.js และแก้หน้างานยาก
- การเขียน SVG ตรงๆ ใน `RadarChart.tsx` และ `ScoreGaugeRadar.tsx` ทำให้ได้กราฟวงแหวน `10→990` ล้อม Radar 4 ทักษะเหมือนแอป Migii เป๊ะๆ เบา โหลดไว ไม่มี Error และอธิบายสูตรตรีโกณมิติ (`sin`/`cos`) ให้อาจารย์ฟังแล้วดูโปรสุดๆ!

---

# บทที่ 3: สถาปัตยกรรมระบบ & เส้นทางไหลของข้อมูล (Architecture & Data Flows)

```mermaid
flowchart TD
    User["ผู้ใช้ (Guest / Google / Email)"] --> Pages["Frontend Pages (src/app/*)"]
    Pages --> Context["AppContext (src/context/AppContext.tsx)"]
    Context --> Local["LocalStorage (เก็บทันทีในเครื่อง)"]
    Context --> Scoring["Scoring Engine (src/lib/scoring.ts)"]
    Context --> CloudSync["Cloud Sync (src/lib/storage.ts)"]
    CloudSync --> Supabase["Supabase PostgreSQL (5 ตาราง + RLS)"]
    Pages --> Data["Static Content Engine (src/data/*)"]
    Pages --> Audio["Web Speech API & Web Audio API (src/lib/sound.ts)"]
    Pages --> API["Next.js API Routes (/api/leaderboard, /auth/callback)"]
    API --> Supabase
```

### เส้นทางที่ 1: เข้าใช้งานครั้งแรก (Onboarding → Placement Test 10 ข้อ)
1. ผู้ใช้เปิด `/` → `HomePage` ตรวจว่า `state.profile.onboardingCompleted === false` → พาไป `/onboarding` อัตโนมัติ
2. **Step 1 (วางแผน)**: ผู้ใช้เลือกวันสอบ (`examDate` → คำนวณ `D-xx`) + เป้าคะแนน (`targetScore`) → `calculateRecommendedDailyGoal` คำนวณจำนวนข้อต่อวัน (`dailyGoalQuestions`) ให้อัตโนมัติ (หรือกด "ข้ามไปหน้าหลัก" มุมขวาบนได้ทันที)
3. **Step 2 (มินิเทส 10 ข้อ)**: ดึงข้อสอบจาก `PLACEMENT_QUESTIONS` (Listening 3, Vocab 2, Grammar 3, Reading 2)
4. **Step 3 (ผลลัพธ์)**: คำนวณคะแนน TOEIC เบื้องต้น (`150–850`), บันทึกข้อที่ผิดเข้า `mistakes`, บวก XP + นับเข้า `dailyQuestionsDone`, แสดงวงแหวน `ScoreGaugeRadar` + วงกลม 1–10 (คลิกดูเฉลยได้) → กด **"ไปหน้าหลัก"**

### เส้นทางที่ 2: เล่นด่าน / ทำ Mini-Mock / ซ่อมจุดอ่อน
1. ผู้ใช้เลือกด่านจากหน้าแรก `/` (เช่น `/learn/u1-l1`) → โหลดคำถาม 5 ข้อจาก `getQuestionsByLessonId("u1-l1")`
2. ทุกครั้งที่ตอบ: เล่นเสียง `playCorrect()` / `playWrong()`, เปิดแถบเฉลยภาษาไทย + ทริคจำ TOEIC
3. เมื่อจบด่าน: เรียก `completeLesson(...)` ใน `AppContext` → อัปเดตพร้อมกัน 6 อย่าง:
   - เพิ่ม `totalXp` และ `weeklyXp`
   - อัปเดต `streakDays` (เช็กว่าเล่นต่อเนื่องจากเมื่อวานไหม)
   - เพิ่ม `dailyQuestionsDone` (รีเซ็ตเป็น 0 อัตโนมัติเมื่อขึ้นวันใหม่)
   - บันทึกดาว (0–3 ดาว) และ `bestScore` ลง `completedLessons`
   - อัปเดตความแม่นยำ 4 ทักษะลง `skillStats` (ทำให้ Radar Chart และ Estimated TOEIC ขยับทันที!)
   - เก็บข้อที่ตอบผิดลง `mistakes` เพื่อให้ไปซ่อมคืนในหน้า `/mistakes`
4. `persistState` บันทึกลง `LocalStorage` ทันที และถ้าล็อกอินอยู่จะยิง `syncStateToCloud` ขึ้น Supabase เบื้องหลัง

### เส้นทางที่ 3: Smart Guest → Google Login (โอนแต้มอัตโนมัติ!)
1. อาจารย์หรือเพื่อนเข้ามาเล่นแบบ **Guest** ได้ 120 XP → ระบบเก็บไว้ใน `localStorage` (`kmitl_toeic_quest_v1`)
2. เปิดหน้า `/leaderboard` → แสดงอันดับจำลองของตัวเองแทรกในตารางจริง (แถวเส้นประสีส้ม) พร้อมปุ่มชวนล็อกอิน
3. พอกด **"เข้าสู่ระบบด้วย Google"**:
   - เรียก `supabase.auth.signInWithOAuth({ provider: 'google' })`
   - Google ยืนยันตัวตนแล้วส่งกลับมาที่ `https://ialezfbdwszrcfcsrzfq.supabase.co/auth/v1/callback` → ส่งต่อกลับมาเว็บเราที่ `/auth/callback`
   - `AppContext` ตรวจจับ Session ใหม่ → โหลดข้อมูลเก่าจาก Cloud (`loadCloudState`) → เรียก **`mergeGuestIntoCloud`** รวม XP, ด่านที่จบ, สถิติ 4 ทักษะ, คลังข้อผิด และวันสอบจาก Guest เข้ากับบัญชี Cloud → ซิงค์ขึ้น Supabase ทันที!
   - **ผลลัพธ์**: คะแนนที่เล่นตอนเป็น Guest ไม่หายแม้แต่แต้มเดียว และชื่อขึ้น Leaderboard จริงทันที!

---

# บทที่ 4: เจาะลึกทุกไฟล์ทั้งโปรเจกต์แบบไฟล์ต่อไฟล์ (Complete File Map)

### 4.1 ไฟล์ตั้งค่าหลักของโปรเจกต์ (Root Files)
| ไฟล์ | หน้าที่แบบเข้าใจง่าย |
|---|---|
| `package.json` | บัญชีรายชื่อไลบรารีที่ใช้ (`next`, `react`, `@supabase/supabase-js`, `lucide-react`, `tailwindcss`) และคำสั่งลัด (`npm run dev`, `npm run build`) |
| `tsconfig.json` | กฎของ TypeScript และตั้งชื่อย่อ `@/*` ให้ชี้ไปที่โฟลเดอร์ `src/*` |
| `next.config.ts` | ตั้งค่า Next.js (เปิด `images.unoptimized: true` เพื่อไม่ให้ติดข้อจำกัดรูปโปรไฟล์ Google) |
| `tailwind.config.ts` | ตั้งค่าพาเลตสีธีม **`kmitl`** (`#F26522`), **`duo`** (`#58CC02`, `#1CB0F6`) และเงาปุ่ม 3D (`3d-orange`) |
| `postcss.config.mjs` | ตัวช่วยแปลง Tailwind CSS เป็น CSS มาตรฐานให้เบราว์เซอร์อ่านเข้าใจ |
| `.gitignore` | รายชื่อไฟล์ต้องห้ามที่ Git จะไม่อัปขึ้น GitHub เด็ดขาด (`node_modules/`, `.next/`, `.env.local`) |
| `.env.example` | แม่แบบไฟล์ตั้งค่า Supabase (ปลอดภัย ขึ้น GitHub ได้ ไม่มีรหัสจริง) |
| `.env.local` | ไฟล์ตั้งค่าจริงในเครื่องคุณ (มี `NEXT_PUBLIC_SUPABASE_URL` และ `NEXT_PUBLIC_SUPABASE_ANON_KEY` — **ไม่ขึ้น GitHub**) |

### 4.2 สมองหลักและฝั่ง Backend (ความรับผิดชอบของคุณ — branch `backend`)
| ไฟล์ | หน้าที่และจุดสำคัญ |
|---|---|
| `src/types/index.ts` | "พจนานุกรมโครงสร้างข้อมูลกลาง" กำหนดหน้าตาของ `Question`, `Unit`, `Lesson`, `Flashcard`, `UserProfile`, `PlacementResult`, `TheoryTopic`, `AppState` |
| `src/context/AppContext.tsx` | "ศูนย์ควบคุม State กลางของทั้งแอป" ห่อทุกหน้าเว็บไว้ด้วย `<AppProvider>` ทำให้หน้าไหนก็เรียก `useApp()` เพื่ออ่านคะแนนและสั่งบันทึกข้อมูลได้ |
| `src/lib/supabase.ts` | สร้างตัวเชื่อมต่อ Supabase (`getSupabaseClient`) และฟังก์ชันเช็กว่าตั้งค่า `.env.local` แล้วหรือยัง (`isSupabaseConfigured`) |
| `src/lib/scoring.ts` | รวมสูตรคณิตศาสตร์ทั้งหมด: คำนวณคะแนน TOEIC, วันนับถอยหลัง `D-xx`, ความเข้มข้นรายวัน, ดาว, ช่วงคะแนน, และหาจุดอ่อน |
| `src/lib/sound.ts` | ระบบเสียงเอฟเฟกต์ (Web Audio API: `playCorrect`, `playWrong`, `playLevelUp`, `playClick`) และระบบอ่านออกเสียง Listening Lab (`speakText`, `stopSpeaking`) |
| `src/lib/storage.ts` | จัดการ LocalStorage (`loadLocalState`, `saveLocalState`), Supabase Cloud (`loadCloudState`, `syncStateToCloud`) และรวมแต้ม Guest (`mergeGuestIntoCloud`) |
| `src/app/api/leaderboard/route.ts` | Backend API `GET /api/leaderboard?mode=weekly\|alltime` ดึง Top 25 จากตาราง `profiles` ใน Supabase (ถ้า DB ยังว่างจะคืนรายชื่อจำลองเด็ก KMITL 8 คนแทน) |
| `src/app/api/sync/route.ts` | Backend API `POST /api/sync` ตรวจสอบโครงสร้างข้อมูลที่ส่งมาซิงก์ |
| `src/app/auth/callback/route.ts` | รับโค้ดยืนยันตัวตนหลังจากผู้ใช้ล็อกอิน Google เสร็จแล้วแลกเป็น Session Cookie พากลับหน้าแรก |
| `supabase/schema.sql` | คำสั่ง SQL สร้าง 5 ตาราง + Index + กฎ RLS + Trigger + Migration v2 |

### 4.3 คลังข้อมูลเนื้อหา TOEIC (ความรับผิดชอบของคุณ — `src/data/`)
| ไฟล์ | เนื้อหาข้างใน |
|---|---|
| `src/data/units.ts` | โครงสร้าง **4 Units** (`A2 Office Survival`, `A2+ Business Flow`, `B1 Corporate Core`, `B1+ Exit Exam Sprint`) × 4 ด่าน = **16 ด่าน** |
| `src/data/questions.ts` | คลังข้อสอบ **80 ข้อ** (5 ข้อ × 16 ด่าน) ครบ Vocab/Grammar/Listening/Reading พร้อมเฉลยไทย (`explanationTh`) และทริคจำ (`tipTh`) |
| `src/data/placementTest.ts` | ข้อสอบ **Placement Mini-Test 10 ข้อ** (Listening 3, Vocab 2, Grammar 3, Reading 2) สำหรับหน้า `/onboarding` |
| `src/data/mockExam.ts` | ข้อสอบ **Timed Mini-Mock Exam 16 ข้อ** (ทักษะละ 4 ข้อ) สำหรับหน้า `/mock` |
| `src/data/flashcards.ts` | คำศัพท์ TOEIC ออกสอบบ่อย **64 คำ** (ระดับละ 16 คำ: A2, A2+, B1, B1+) พร้อมคำอ่านและตัวอย่างประโยค |
| `src/data/theory.ts` | บทสรุป **ทฤษฎีความรู้พื้นฐาน TOEIC 6 บท** พร้อมตัวอย่างประโยคและกล่อง TOEIC Hack สำหรับหน้า `/theory` |
| `src/data/index.ts` | จุดรวม Export ทั้งหมด + ฟังก์ชันค้นหา (`getLessonById`, `getQuestionsByLessonId`, `getQuestionById`) |

### 4.4 ฝั่ง Frontend Components & Pages (ความรับผิดชอบของเพื่อน — branch `frontend`)
| ไฟล์ | หน้าที่บนหน้าจอ |
|---|---|
| `src/app/layout.tsx` | โครงหลักครอบทุกหน้า โหลดฟอนต์ภาษาไทย `Prompt` + อังกฤษ `Nunito` และวาง `Navbar` + `AuthModal` |
| `src/app/globals.css` | สไตล์พื้นฐาน + คลาสปุ่มนูน 3D (`btn-3d-orange`, `btn-3d-green`, `btn-3d-blue`, `btn-3d-white`, `card-duo`) + เอฟเฟกต์พลิกการ์ด 3D |
| `src/components/Navbar.tsx` | เมนูซ้าย (Desktop) และแถบ 5 เมนูล่าง (Mobile) + แถบ Streak/Hearts/XP + ซ่อนอัตโนมัติในหน้า `/learn/*` และ `/onboarding` |
| `src/components/AuthModal.tsx` | หน้าต่าง Popup ล็อกอิน Google 1 คลิก + Email/Password + ป้ายแจ้งเตือนการโอน Guest XP |
| `src/components/ListeningPlayer.tsx` | เครื่องเล่นเสียงฝึกฟัง (ปุ่ม Play/Stop, คลื่นเสียงแอนิเมชัน, ปุ่มสลับ US/UK, ปุ่มปรับความเร็ว `0.8x/1.0x/1.2x`, ปุ่มเปิดดู Transcript) |
| `src/components/RadarChart.tsx` | กราฟเรดาร์ 4 ทักษะแบบ Pure SVG สำหรับหน้า Dashboard |
| `src/components/ScoreGaugeRadar.tsx` | วงแหวนคะแนน `10→990` ล้อม Radar Chart 4 ทักษะ พร้อมป้ายธงเป้าหมาย (สไตล์รูปที่ 2) |
| `src/app/page.tsx` | **หน้าหลัก Bento Dashboard** (ป้าย `D-xx`, คะแนนประมาณการ, Streak, Daily Goal, เรียนตามเส้นทาง 4 Units, ประวัติ, สมุดบันทึก, 4 ปุ่มฝึกทักษะ, การ์ดเตรียมสอบ) |
| `src/app/onboarding/page.tsx` | **หน้าเริ่มต้น 3 ขั้นตอน**: เลือกวันสอบ & เป้าคะแนน → มินิเทส 10 ข้อ → หน้าผลลัพธ์วงแหวน Gauge + วงกลมรายข้อ `1–10` |
| `src/app/learn/[lessonId]/page.tsx` | **หน้าเล่นเกมทำข้อสอบประจำด่าน** (Progress Bar, Hearts, Combo Streak, Listening/Reading, แถบเฉลยภาษาไทย, หน้าชนะด่านรับดาว & XP) |
| `src/app/theory/page.tsx` | **หน้าทฤษฎีความรู้พื้นฐาน** กรอง 4 ทักษะได้ + ปุ่มลัดเข้าฝึกด่านจริง |
| `src/app/dashboard/page.tsx` | **หน้าวิเคราะห์สถิติเชิงลึก** เป้าคะแนน Exit Exam, Radar Chart, จุดอ่อน และประวัติการสอบ Mock |
| `src/app/flashcards/page.tsx` | **หน้าท่องศัพท์ 64 คำ** กรองตามระดับ A2–B1+, การ์ดพลิก 3D, กดฟังเสียงออกเสียงได้ |
| `src/app/mistakes/page.tsx` | **หน้าคลังข้อผิด (Mistake Vault)** โหมดซ่อมข้อที่เคยตอบผิดรับโบนัส +10 XP/ข้อ |
| `src/app/mock/page.tsx` | **หน้าจำลองสอบจับเวลา 12 นาที** 16 ข้อ + แถบเลือกเลขข้อ + รายงานผลแยก 4 ทักษะ + เฉลยทุกข้อ |
| `src/app/leaderboard/page.tsx` | **หน้าจัดอันดับ** สลับแท็บ This Week / All-Time + โพเดียม Top 3 + แถวจำลองอันดับสำหรับ Guest |

---

# บทที่ 5: เจาะลึกฐานข้อมูล Supabase PostgreSQL (5 ตาราง + RLS + Trigger + Migration v2)

ฐานข้อมูลของเราเก็บใน PostgreSQL บน Supabase แบ่งเป็น **5 ตาราง** ที่เชื่อมกันด้วย `user_id` (UUID จากระบบ `auth.users` ของ Supabase):

1. **`profiles`** (1 คนมี 1 แถว — ใช้เป็นตารางหลักของ Leaderboard ด้วย)
   - `id` (PK, FK → `auth.users.id`), `display_name`, `avatar_url`, `email`
   - ข้อมูลเกม: `target_score`, `total_xp`, `weekly_xp`, `streak_days`, `hearts`, `estimated_toeic`, `known_flashcards` (array)
   - ข้อมูลแผนสอบ v2: **`exam_date`**, **`daily_goal_questions`**, **`daily_questions_done`**, **`daily_progress_date`**, **`onboarding_completed`**
   - มี **Index** บน `weekly_xp DESC` และ `total_xp DESC` เพื่อให้หน้า Leaderboard ดึงอันดับเร็วแม้มีคนเล่นเป็นหมื่นคน
2. **`lesson_progress`** (PK: `user_id, lesson_id`) — เก็บ `best_score` (0–100), `stars` (0–3), `completed_at`
3. **`skill_stats`** (PK: `user_id, skill`) — เก็บ `correct` และ `total` แยก 4 ทักษะ (`vocab`, `grammar`, `reading`, `listening`)
4. **`mistakes`** (PK: `user_id, id`) — เก็บ `question_id`, `wrong_index`, `resolved` (ซ่อมแล้วหรือยัง)
5. **`mock_attempts`** (PK: `user_id, id`) — เก็บประวัติการสอบ Mini-Mock (`score`, `estimated_toeic`, `time_spent_sec`, `skill_breakdown` แบบ JSONB)

### ระบบความปลอดภัย Row Level Security (RLS)
- ทุกตารางเปิด `ENABLE ROW LEVEL SECURITY`
- ตาราง `lesson_progress`, `skill_stats`, `mistakes`, `mock_attempts`: ตั้งกฎ `auth.uid() = user_id` → ผู้ใช้เห็นและแก้ได้เฉพาะของตัวเองเท่านั้น
- ตาราง `profiles`: อนุญาต `FOR SELECT USING (true)` เพื่อให้ทุกคนอ่านอันดับบน Leaderboard ได้ แต่ `INSERT / UPDATE / DELETE` ล็อกไว้เฉพาะ `auth.uid() = id` (แฮกแก้คะแนนคนอื่นไม่ได้!)

### ระบบ Trigger อัตโนมัติ (`handle_new_user`)
- ทันทีที่มีคนกดล็อกอิน Google หรือสมัคร Email ใหม่ในระบบ `auth.users` ฐานข้อมูลจะรัน Trigger สร้างแถวใน `public.profiles` พร้อมดึงชื่อและรูปโปรไฟล์ Google มาใส่ให้อัตโนมัติ

### คำสั่ง SQL Migration v2 (สำหรับฐานข้อมูลที่คุณสร้างไปแล้ว)
ไปที่ **Supabase → SQL Editor → New query** แล้วรัน 5 บรรทัดนี้ (ปลอดภัย 100% ไม่ลบข้อมูลเก่า):
```sql
alter table public.profiles add column if not exists exam_date text;
alter table public.profiles add column if not exists daily_goal_questions integer not null default 15;
alter table public.profiles add column if not exists daily_questions_done integer not null default 0;
alter table public.profiles add column if not exists daily_progress_date text not null default to_char(now(), 'YYYY-MM-DD');
alter table public.profiles add column if not exists onboarding_completed boolean not null default false;
```
*(หมายเหตุ: ถึงแม้ยังไม่ได้รัน 5 บรรทัดนี้ โค้ดใน `src/lib/storage.ts` ก็เขียนระบบ Fallback ดักไว้ให้แล้ว เว็บจึงไม่พังแน่นอน แต่รันไว้เพื่อให้วันสอบและ Daily Goal ซิงค์ข้ามเครื่องได้ 100%!)*

---

# บทที่ 6: เจาะลึกสูตรคณิตศาสตร์และอัลกอริทึมทั้งหมดในระบบ

ทุกสูตรรวมอยู่ในไฟล์เดียวคือ `src/lib/scoring.ts` (อ่านง่ายและเปิดโชว์อาจารย์ได้ทันที):

1. **สูตรประมาณการคะแนน TOEIC (`calculateEstimatedToeic`)**:
   - ฐานเริ่มต้นระดับ A2 = **`350` คะแนน**, เพดานสูงสุด = **`950` คะแนน**
   - `accuracyBonus` = `(ความแม่นยำเฉลี่ย 4 ทักษะ / 100) × 420`
   - `lessonBonus` = `min(1, จำนวนด่านที่จบ / 12) × 180`
   - รวมเบื้องต้น = `350 + accuracyBonus + lessonBonus`
   - ถ้าเคยสอบ Mini-Mock แล้ว จะถ่วงน้ำหนัก: **`(คะแนนจากด่าน × 55%) + (คะแนน Mock ล่าสุด × 45%)`**
   - ปัดเศษลงท้ายด้วย `0` หรือ `5` (`Math.round(score / 5) * 5`) ให้เหมือนสเกลคะแนน TOEIC ของจริง!

2. **สูตรคะแนนมินิเทสวัดระดับ 10 ข้อ (`calculatePlacementToeic`)**:
   - `score / total` แปลงเข้าสเกล **`150 + ratio × 700`** (ช่วง 150–850 คะแนน ปัดหลัก 5)
   - เช่น ทำได้ 3/10 → `150 + 0.3 × 700 = 360` | ทำได้ 7/10 → `150 + 0.7 × 700 = 640`

3. **สูตรช่วงคะแนนประมาณการหน้าหลัก (`getEstimatedScoreRange`)**:
   - แสดงช่วง `±35 คะแนน` (ปัดหลัก 5) เช่น `420` แสดงเป็น **`385 – 455`** เพื่อสื่อถึงช่วงความคลาดเคลื่อนจริงแบบแอป Migii

4. **สูตรวันนับถอยหลัง (`calculateDaysUntilExam`)**:
   - `Math.max(0, Math.ceil((วันสอบ - วันนี้เวลา 00:00) / 86,400,000 ms))` → แสดงเป็นป้าย **`D-59`**

5. **สูตรคำนวณความเข้มข้นรายวันอัตโนมัติ (`calculateRecommendedDailyGoal`)**:
   - คำนวณ **`pointsPerDay = (targetScore - currentScore) / daysLeft`**
   - ถ้า `< 2` คะแนน/วัน → **สบายๆ** (`10 ข้อ/วัน · ~5 นาที`)
   - ถ้า `2 – 4.5` คะแนน/วัน → **เข้มข้นปานกลาง** (`15 ข้อ/วัน · ~10 นาที`)
   - ถ้า `4.5 – 8` คะแนน/วัน → **เข้มข้นสูง** (`20 ข้อ/วัน · ~15 นาที`)
   - ถ้า `≥ 8` คะแนน/วัน → **โค้งสุดท้าย Sprint!** (`30 ข้อ/วัน · ~20 นาที`)

6. **สูตรดาว (`calculateStars`) & Streak (`computeNextStreak`)**:
   - ดาว: `≥90% = 3 ดาว`, `≥70% = 2 ดาว`, `≥50% = 1 ดาว`, `<50% = 0 ดาว`
   - Streak: ถ้าเล่นซ้ำวันเดิมคงค่าเดิม | ถ้าเล่นต่อจากเมื่อวาน `+1 วัน` | ถ้าขาดช่วงรีเซ็ตเป็น `1 วัน`

---

# บทที่ 7: เจาะลึก Git & GitHub แบบ 3 Branch สำหรับทีม 2 คน

### ทำไมต้องแบ่ง 3 Branch?
เปรียบเทียบเหมือน **"ต้นฉบับหนังสือ 1 เล่ม (`main`)"** กับ **"สมุดร่าง 2 เล่ม (`backend`, `frontend`)"**:
- **`main`**: ต้นฉบับที่ขึ้นพิมพ์จริง (เชื่อม Vercel Auto-Deploy ไปที่ `https://kmitl-exitexam.vercel.app`) และเราตั้ง **Branch Protection** ล็อกไว้ให้เพื่อนแก้ตรงๆ ไม่ได้ ต้องส่ง Pull Request ให้คุณตรวจก่อน
- **`backend`**: สมุดร่างของคุณสำหรับแก้ API, สูตรคำนวณ, ข้อสอบ, SQL
- **`frontend`**: สมุดร่างของเพื่อนสำหรับแก้หน้าเว็บ, สี, Layout, ปุ่ม 3D

### คำถามสำคัญ: เพื่อนแก้หน้าเว็บไปเรื่อยๆ เว็บจริงเปลี่ยนไหม?
**ไม่เปลี่ยนครับ!**
- ทุกครั้งที่เพื่อนรัน `git push origin frontend` โค้ดจะอยู่แค่ใน branch `frontend` (Vercel จะสร้างลิงก์ Preview ชั่วคราวให้กดดูเล่น แต่ลิงก์หลัก `kmitl-exitexam.vercel.app` ยังเหมือนเดิม 100%)
- เว็บจริงจะเปลี่ยนก็ต่อเมื่อเพื่อนกด **Create Pull Request (`frontend → main`)** แล้ว **คุณตรวจสอบและกด Merge** เท่านั้น!

### วิธีรับมือถ้าเกิด Merge Conflict (ไฟล์ชนกัน)
1. กฎป้องกันตั้งแต่ต้น: คุณแก้เฉพาะ `src/lib/`, `src/data/`, `src/app/api/`, `supabase/` | เพื่อนแก้เฉพาะ `src/components/`, หน้าใน `src/app/`, `globals.css` → โอกาสชนกันแทบจะเป็น **0%**
2. หากเผลอแก้ไฟล์เดียวกัน (เช่น `Navbar.tsx`): บนหน้า PR ของ GitHub จะขึ้นปุ่ม **Resolve conflicts** → กดเข้าไปเลือกเก็บโค้ดเวอร์ชันที่ต้องการ ลบเครื่องหมาย `<<<<<<<`, `=======`, `>>>>>>>` ออก แล้วกด **Mark as resolved → Commit merge**

---

# บทที่ 8: คู่มือซ้อมพรีเซนต์ — 20 คำถามยอดฮิตที่อาจารย์ชอบถาม + แนวคำตอบ

### หมวด A: ภาพรวมและคุณค่าของงาน (Product & UX)
1. **ทำไมไม่เริ่มสอนจาก A1 (พื้นฐาน ABC) แบบ Duolingo ทั่วไป?**
   > กลุ่มเป้าหมายคือนักศึกษา KMITL ที่ต้องสอบ Exit Exam ซึ่งมีพื้นฐานมัธยมอยู่แล้ว เริ่มที่ระดับ **A2** จึงประหยัดเวลาและเน้นคำศัพท์/ไวยากรณ์บริบทธุรกิจที่ออกสอบ TOEIC จริงทันที
2. **จุดเด่น (WOW Factor) ที่ต่างจากเว็บทำข้อสอบทั่วไปคืออะไร?**
   > รวม 3 จุดแข็งไว้ในเว็บเดียว: (1) **Onboarding + มินิเทส 10 ข้อ** ที่วัดจุดอ่อนและคำนวณแผนความเข้มข้นจากวันสอบ (`D-xx`) อัตโนมัติ, (2) **Gamification** แบบ Duolingo (XP, Streak, Daily Goal, Sound FX, Leaderboard แข่งกับเพื่อนเรียลไทม์), และ (3) **Listening Lab ฟรี 100%** ปรับสำเนียง US/UK และความเร็วได้
3. **ทำไมหน้าแรกต้องมีทั้ง "เรียนตามเส้นทาง" และ "ปุ่มฝึกแยก 4 ทักษะ"?**
   > รองรับพฤติกรรม 2 แบบ: คนที่อยากเรียนไล่ระดับจาก A2→B1+ ใช้ "เรียนตามเส้นทาง" ส่วนคนที่รู้จุดอ่อนตัวเองจาก Radar Chart กดปุ่มฝึกเฉพาะด้าน (เช่น การฟังอย่างเดียว) ได้ทันที
4. **ถ้าคนเข้ามาลองเล่นแบบ Guest ยังไม่ล็อกอิน จะเสียคะแนนฟรีไหม?**
   > ไม่เสียครับ โหมด Guest เก็บลง `LocalStorage` ให้ลองเล่นและเห็นอันดับจำลองบน Leaderboard ทันที พอตัดสินใจล็อกอิน Google ฟังก์ชัน `mergeGuestIntoCloud` จะโอน XP, วันสอบ และคลังข้อผิดทั้งหมดขึ้นบัญชี Cloud ให้อัตโนมัติ

### หมวด B: สถาปัตยกรรมและเทคโนโลยี (Architecture & Tech Stack)
5. **โครงสร้างโปรเจกต์แยก Frontend กับ Backend ยังไงในเมื่อใช้ Next.js ตัวเดียว?**
   > แยกตามโฟลเดอร์และหน้าที่ชัดเจนครับ: Frontend อยู่ใน `src/components/` และหน้าเพจใน `src/app/` ส่วน Backend อยู่ใน `src/app/api/` (API Routes), `src/lib/` (Business Logic & Cloud Sync), `src/data/` และฐานข้อมูลบน Supabase PostgreSQL
6. **ทำไมใช้ Supabase แทนที่จะเขียน Express + MySQL เอง?**
   > Supabase เป็น PostgreSQL มาตรฐานระดับโปรดักชันที่มี Authentication (Google OAuth) และ Row Level Security มาให้พร้อม ทำให้ทีม 2 คนโฟกัสกับฟีเจอร์การเรียนรู้ได้เต็มที่และ Deploy ฟรี 100% ไม่มีปัญหาเซิร์ฟเวอร์หลับ
7. **ระบบ Listening ทำงานยังไง เสียค่า API ไหม?**
   > ใช้ **Web Speech API** (`window.speechSynthesis`) ที่มีในเบราว์เซอร์ ฟรี 100% สามารถเลือกเสียง `en-US` / `en-GB` และปรับความเร็ว `0.8x / 1.0x / 1.2x` ได้ทันทีโดยไม่ต้องโฮสต์ไฟล์เสียง MP3
8. **เสียงเอฟเฟกต์ตอนตอบถูก/ผิดมาจากไหน?**
   > สังเคราะห์สดด้วย **Web Audio API** (`OscillatorNode`) ในไฟล์ `src/lib/sound.ts` ไม่ต้องโหลดไฟล์เสียงภายนอก

### หมวด C: ฐานข้อมูลและความปลอดภัย (Database & Security)
9. **ออกแบบฐานข้อมูลกี่ตาราง และเชื่อมกันยังไง?**
   > 5 ตารางครับ: `profiles`, `lesson_progress`, `skill_stats`, `mistakes`, `mock_attempts` ทั้งหมดเชื่อมด้วย Foreign Key `user_id` ไปยัง `auth.users(id)` พร้อม `ON DELETE CASCADE`
10. **ป้องกันไม่ให้ผู้ใช้แฮกยิง API แก้คะแนนคนอื่นบน Leaderboard ยังไง?**
    > เปิด **Row Level Security (RLS)** ทุกตารางบน PostgreSQL โดยบังคับนโยบาย `auth.uid() = id` สำหรับการแก้ไขข้อมูล ทำให้ถึงแม้จะมี `anon key` ก็แก้แถวของคนอื่นไม่ได้ครับ
11. **ทำไมไฟล์ `.env.local` ถึงไม่ถูกอัปขึ้น GitHub?**
    > ใส่ไว้ใน `.gitignore` เพื่อป้องกัน API Keys รั่วไหล และสร้าง `.env.example` เป็นแม่แบบให้เพื่อนร่วมทีมแทน ส่วนบนเว็บจริงตั้งค่าผ่าน Environment Variables ของ Vercel โดยตรง
12. **ถ้ายังไม่ได้ต่ออินเทอร์เน็ตหรือยังไม่ได้ใส่คีย์ Supabase เว็บจะพังไหม?**
    > ไม่พังครับ เราออกแบบ **Graceful Fallback** ไว้ใน `src/lib/supabase.ts` และ `src/app/api/leaderboard/route.ts` ให้เว็บทำงานได้ครบทุกฟีเจอร์ผ่าน LocalStorage + Demo Leaderboard บน `localhost` ทันที

### หมวด D: สูตรคำนวณและเนื้อหา (Algorithms & Content)
13. **สูตรคำนวณคะแนน TOEIC คาดการณ์เชื่อถือได้แค่ไหน คิดยังไง?**
    > อยู่ใน `src/lib/scoring.ts`: เริ่มฐาน A2 ที่ 350 คะแนน บวกคะแนนความแม่นยำ 4 ทักษะ (420) และความคืบหน้าบทเรียน (180) แล้วถ่วงน้ำหนัก 45% กับผลสอบจับเวลา Mini-Mock ล่าสุด จากนั้นปัดหลัก 5 ตามมาตรฐาน TOEIC จริง
14. **ความเข้มข้นรายวัน (Daily Goal) คำนวณยังไง?**
    > นำส่วนต่างคะแนน `(เป้าคะแนน - คะแนนปัจจุบัน)` หารด้วยจำนวนวันที่เหลือก่อนสอบ (`D-xx`) เพื่อแนะนำจำนวนข้อที่เหมาะสมต่อวัน (10 / 15 / 20 / 30 ข้อ) และยังอนุญาตให้ผู้เรียนปรับเองได้
15. **เนื้อหาข้อสอบเก็บไว้ที่ไหน ถ้าจะเพิ่มข้อสอบใหม่ต้องแก้กี่จุด?**
    > เก็บแบบโครงสร้าง TypeScript ที่ชัดเจนใน `src/data/` (`questions.ts`, `placementTest.ts`, `mockExam.ts`, `flashcards.ts`, `theory.ts`) เพิ่มข้อสอบใหม่แค่เติม 1 Object ในไฟล์เดียว หน้าเว็บและระบบคำนวณรองรับอัตโนมัติทันที

### หมวด E: การทำงานกลุ่มและ DevOps (PM, Git & Deployment)
16. **แบ่งงานทีม 2 คนและจัดการ GitHub ยังไงไม่ให้โค้ดทับกัน?**
    > ใช้โครงสร้าง **3 Branch (`main`, `backend`, `frontend`)** แบ่งโฟลเดอร์ชัดเจน ล็อก `main` ด้วย Branch Protection ให้ PM รีวิวและ Merge ผ่าน Pull Request เท่านั้น
17. **Deploy ยังไง ทำไมเปิดได้ทั้ง `localhost` และ Public URL ฟรี?**
    > บนเครื่องรัน `npm run dev` ได้ `localhost:3000` ส่วน Public URL เชื่อม GitHub เข้า **Vercel Free Tier** เมื่อ Merge เข้า `main` จะ Auto-Build และ Auto-Deploy ไปที่ `https://kmitl-exitexam.vercel.app` ภายใน ~1 นาที
18. **ถ้าอนาคตมีผู้ใช้งาน 10,000 คน ระบบจะรองรับยังไง (Scalability)?**
    > Vercel ใช้ Edge CDN รองรับทราฟฟิกหน้าเว็บอัตโนมัติ ส่วน PostgreSQL เราสร้าง Index บน `weekly_xp` และ `total_xp` ไว้แล้ว และสามารถย้ายคลังข้อสอบจากไฟล์ `src/data/` ไปเก็บในตาราง DB พร้อมระบบ Admin CMS ได้ในเฟสถัดไป
19. **ใช้ AI ช่วยทำโปรเจกต์ตรงไหนบ้าง และทีมเข้าใจโค้ดจริงไหม?**
    > ใช้ AI ช่วยออกแบบโครงสร้าง ร่างข้อสอบ และเร่งการเขียนโค้ดพื้นฐาน โดยกำหนดหลักการให้โค้ดเรียบง่าย แยกโมดูลชัดเจน ไม่มีไลบรารีซับซ้อนเกินจำเป็น เพื่อให้ทั้ง PM/Backend และ Frontend เข้าใจทุกไฟล์และสามารถแก้โค้ดสดหน้างานได้เอง
20. **อยากพัฒนาต่อยอดอะไรในอนาคต (Future Work)?**
    > เพิ่มข้อสอบเต็มรูปแบบ 200 ข้อ (2 ชั่วโมง), ระบบรีเซ็ต Weekly League อัตโนมัติทุกวันจันทร์ด้วย Supabase Cron, ระบบเพื่อน/ห้องแข่งเฉพาะคณะใน KMITL, และระบบวิเคราะห์คำศัพท์ที่ตอบผิดบ่อยด้วย Spaced Repetition ขั้นสูง

---

# บทที่ 9: คู่มือแก้โค้ดสดหน้างาน 10 โจทย์ (Live Coding โดยไม่ใช้ AI)

ถ้าอาจารย์สั่งให้ลองแก้โค้ดสดตอนพรีเซนต์ ให้เปิดไฟล์ตามตารางนี้แล้วกด Save (`Ctrl+S`) — หน้าเว็บ `localhost:3000` จะเปลี่ยนทันทีภายใน 1 วินาที!

| # | โจทย์ที่อาจารย์อาจสั่ง | ไฟล์ที่ต้องเปิด | จุดที่ต้องแก้ |
|---|---|---|---|
| 1 | **เปลี่ยนสีหลักของปุ่มทั้งเว็บ** (เช่น ส้ม → น้ำเงิน) | `src/app/globals.css` | แก้ `#F26522` และ `#C4470E` ใน `.btn-3d-orange` |
| 2 | **เปลี่ยนชื่อเว็บหรือคำโปรยที่เมนูซ้าย** | `src/components/Navbar.tsx` | ค้นหา `KMITL` / `A2 → Exit Exam Quest` แล้วแก้ข้อความ |
| 3 | **เพิ่มข้อสอบใหม่ 1 ข้อในด่านแรก** | `src/data/questions.ts` | ก๊อปปี้ Object ที่ `lessonId: "u1-l1"` เปลี่ยน `id` (เช่น `q-u1-l1-6`), `prompt`, `choices`, `correctIndex` |
| 4 | **เพิ่มข้อสอบใหม่ในมินิเทสวัดระดับ** | `src/data/placementTest.ts` | ก๊อปปี้ Object ข้อสุดท้าย `pt-10` แล้วเพิ่มเป็น `pt-11` |
| 5 | **เปลี่ยนเป้าคะแนนเริ่มต้น (เช่น 500 → 600)** | `src/lib/storage.ts` | แก้ `targetScore: 500` ใน `DEFAULT_APP_STATE` |
| 6 | **เปลี่ยนจำนวนข้อ Daily Goal เริ่มต้น** | `src/lib/storage.ts` | แก้ `dailyGoalQuestions: 15` ใน `DEFAULT_APP_STATE` |
| 7 | **เปลี่ยนเวลาสอบ Mini-Mock (เช่น 12 นาที → 5 นาที)** | `src/app/mock/page.tsx` | ค้นหา `12 * 60` แล้วเปลี่ยนเป็น `5 * 60` |
| 8 | **เปลี่ยนรางวัล XP ของด่านแรก** | `src/data/units.ts` | หา `id: "u1-l1"` แล้วแก้ `xpReward: 50` เป็นค่าใหม่ |
| 9 | **เพิ่มหัวข้อทฤษฎีใหม่ 1 บท** | `src/data/theory.ts` | ก๊อปปี้ Object ใน `THEORY_TOPICS` แล้วเปลี่ยน `id`, `titleTh`, `keyPoints` |
| 10 | **เปลี่ยนโบนัส XP ตอนซ่อมข้อผิดใน Mistake Vault** | `src/context/AppContext.tsx` | ค้นหา `resolveMistake` แล้วแก้ `+ 10` เป็นตัวเลขที่อาจารย์สั่ง |

---

> **เช็กลิสต์ก่อนวันพรีเซนต์ 1 วัน:**
> - [ ] รัน SQL Migration v2 (5 บรรทัด) และ Migration v3 (3 บรรทัด) ใน Supabase SQL Editor เรียบร้อย
> - [ ] ทดสอบเข้า `https://kmitl-exitexam.vercel.app` ในโหมด Incognito (ไม่ระบุตัวตน) เพื่อเทสหน้า Onboarding + มินิเทส 10 ข้อ + กด Login Google + ดูชื่อขึ้น Leaderboard
> - [ ] ทดสอบรัน `npm run dev` บน `localhost:3000` เผื่อเน็ตห้องเรียนมีปัญหา
> - [ ] เปิดแท็บ `supabase.com`, `github.com/Rujinat/kmitl-exitexam` และ `VS Code` เตรียมไว้เผื่ออาจารย์ขอดูโค้ดหรือสั่งแก้สดหน้างาน!

---

# ภาคผนวก: บันทึกการอัปเกรด Blueprint v3 (เขียนต่อท้ายไม่ลบประวัติเดิม)

## สิ่งที่เปลี่ยนแปลงจาก v2 → v3 และเหตุผล (Why)
| หัวข้อ | สิ่งที่แก้ / เพิ่มใหม่ | ทำไมถึงแก้ |
|---|---|---|
| **Merge `8edc339` จากเพื่อน** | รวม Mock Exam Suite (`src/app/mock/page.tsx`) และการล็อก `/onboarding` เข้า `main` | เก็บผลงานเพื่อนไว้ครบ 100% โดยไม่เกิด Merge Conflict |
| **6 ทักษะเต็มระบบ** | ขยาย `SkillType` เพิ่ม **`speaking`** และ **`writing`** ครบทั้ง `types`, `scoring`, `storage`, `AppContext`, `schema.sql` (+ Migration v3), `RadarChart` & `ScoreGaugeRadar` (6 แฉก) | เพื่อนต้องการฝึกครบทุกพาร์ท TOEIC รวมถึง Speaking & Writing |
| **Interactive Speaking & Writing (ฟรี 100%)** | สร้าง `src/components/SpeakingRecorder.tsx` (Web Speech Recognition ตรวจ `% Word Match` + ช่องพิมพ์สำรอง) และ `src/components/WritingBox.tsx` (ตรวจ Keywords + จำนวนคำสด + เฉลยตัวอย่าง) | ให้ฝึกพูดและเขียนได้จริงโดยไม่เสียค่า API และยังสลับเป็นโหมดเลือกช้อยส์สำรองได้ |
| **Session เรียนก่อนทำโจทย์** | เพิ่มหน้าเลือก Session `/practice/[skill]` + ขยาย `units.ts` เป็น **24 ด่าน** โดยทุกด่านมี **`studyGuide` (Mini-Lesson 1 นาที)** ที่แสดงใน `/learn/[lessonId]` ก่อนเริ่มทำโจทย์ | ตอบโจทย์คำแนะนำอาจารย์ที่ต้องการให้มี "ส่วนสอนเนื้อหา" ก่อนทำแบบฝึกหัด |
| **คลังเนื้อหาใหม่** | เพิ่ม `V. to be & S-V Agreement`, `Pronouns & Articles`, `Speaking Strategies`, `Writing Strategies` ใน `theory.ts` (รวม **10 บท**), ข้อสอบรวม **120 ข้อ**, Mock Exam รวม **20 ข้อ** | เพิ่มพื้นฐาน Grammar ที่เพื่อนขอ และรองรับ 6 ทักษะครบชุด |
| **Leaderboard & Edit Plan** | คืนปุ่ม **Leaderboard 🏆** บน Desktop Sidebar และหน้าแรก `/`, คงการล็อกมินิเทสครั้งแรกของเพื่อนไว้ แต่เพิ่มป๊อปอัปแก้วันสอบ/เป้าคะแนนบน `/` และ `/dashboard` | ให้แข่งขันสดบนบอร์ดได้ และยังแก้แผนสอบได้ตลอดเวลา |
| **Mobile / iPad Bottom Bar** | คงของเพื่อนจาก `8edc339` ไว้ **ยังไม่แก้ไข** | รอทำ Grill Me รอบถัดไปก่อนปรับ UX มือถือ/iPad |

## SQL Migration v3 (รันเพิ่มใน Supabase SQL Editor ไม่ลบข้อมูลเก่า)
```sql
alter table public.skill_stats drop constraint if exists skill_stats_skill_check;
alter table public.skill_stats add constraint skill_stats_skill_check
  check (skill in ('vocab', 'grammar', 'reading', 'listening', 'speaking', 'writing'));
```
*(หากยังไม่ได้รัน `src/lib/storage.ts` มี fallback อัตโนมัติไปบันทึก 4 ทักษะเดิมให้ก่อน เพื่อไม่ให้เว็บพัง)*

## คำถามพรีเซนต์เพิ่มเติมสำหรับ v3
- **21. ระบบตรวจ Speaking และ Writing ทำงานยังไงโดยไม่ต้องจ่ายเงินค่า AI API?**
  > Speaking ใช้ **Web Speech Recognition API** ในเบราว์เซอร์แปลงเสียงเป็นข้อความแล้วคำนวณ `% Word Match` เทียบประโยคเป้าหมาย (มีช่องพิมพ์สำรองหากอุปกรณ์ไม่มีไมค์) ส่วน Writing ใช้ **Keyword & Word-Count Rubric** ตรวจโครงสร้างและคำสำคัญสดแบบเรียลไทม์ พร้อม Sample Answer ให้เทียบ
- **22. ถ้าผู้ใช้มีข้อมูล 4 ทักษะเก่าในเครื่องอยู่แล้ว จะพังเมื่ออัปเป็น 6 ทักษะไหม?**
  > ไม่พังครับ `loadLocalState()` และ `mergeGuestIntoCloud()` เติมค่าเริ่มต้น `{ correct: 0, total: 0 }` ให้ `speaking` และ `writing` อัตโนมัติ (Backward-compatible 100%)

---

# ภาคผนวก 2: อัปเดต v3.1 & บทเสริม Responsive Web Design (สำหรับคนเริ่มจาก 0)

## 1. อัปเดตล่าสุด v3.1 (`22fdef8`) — แก้อะไร & ทำไม
| ไฟล์ | สิ่งที่แก้ | เหตุผลที่แก้ |
|---|---|---|
| `src/components/SpeakingRecorder.tsx` | เรียก `navigator.mediaDevices.getUserMedia({ audio: true })` ก่อน `recognition.start()` และแยกข้อความแจ้งเตือนตาม `event.error` (`not-allowed`, `audio-capture`, `no-speech`, `network`) | ให้เบราว์เซอร์เด้งป๊อปอัพขออนุญาตไมค์ชัดเจนและแจ้งสาเหตุจริง (หมายเหตุ: บน Windows หากไม่ได้เสียบหูฟัง ให้เช็ก `Win+I → System → Sound → Input` ว่าเลือกไมค์โน้ตบุ๊กแล้ว หรือใช้ช่องพิมพ์สำรองได้) |
| `src/types/index.ts`, `src/data/flashcards.ts`, `src/app/flashcards/page.tsx` | เพิ่มระดับ **`A1`** ใน `CefrLevel`, เพิ่ม **20 คำศัพท์พื้นฐานระดับ A1** (`office`, `meeting`, `email`, `price`, `pay`, `ticket`, `ready` ฯลฯ) และเพิ่มแท็บกรอง **`A1 (เริ่มต้น)`** — รวมเป็น **84 คำ** (`A1 → A2 → A2+ → B1 → B1+`) | เดิมเริ่มที่ A2 บางคำใกล้เคียง B1 ทำให้ผู้เริ่มต้นไต่ระดับยากเกินไป |
| `src/app/page.tsx` | แก้ป้ายการ์ดข้อสอบ `Mini-Mock จับเวลา 16 ข้อ` → **`20 ข้อ`** | ให้ตรงกับจำนวนข้อจริงหลังเพิ่ม Speaking 2 ข้อ + Writing 2 ข้อใน `mockExam.ts` |

## 2. สรุปยอดตัวเลขคลังข้อมูลล่าสุดของโปรเจกต์ (v3.1)
- **Units / Lessons**: **4 Units × 6 ด่าน = 24 ด่าน** (ทุกด่านมี **`studyGuide` Mini-Lesson 1 นาที**)
- **Questions (`src/data/questions.ts`)**: **120 ข้อ** (Vocab 20, Grammar 20, Listening 20, Reading 20, Speaking 20, Writing 20)
- **Placement Mini-Test (`src/data/placementTest.ts`)**: **10 ข้อ** (ใช้ใน `/onboarding`)
- **Mini-Mock Exam (`src/data/mockExam.ts`)**: **20 ข้อ** (6 ทักษะครบชุด)
- **Flashcards (`src/data/flashcards.ts`)**: **84 คำ** (`A1: 20, A2: 16, A2+: 16, B1: 16, B1+: 16`)
- **Theory Topics (`src/data/theory.ts`)**: **10 บท** (รวม `V. to be & S-V Agreement`, `Pronouns & Articles`, Speaking & Writing Strategies)

## 3. ทำไมลิงก์เดียวเปิดได้ทั้งมือถือ, iPad และคอม? (Responsive Web Design 101)
เว็บสมัยใหม่ไม่สร้างแยก 3 เว็บ แต่ใช้ **1 โค้ดที่ปรับเลย์เอาต์เองตามความกว้างหน้าจอ** ด้วย 4 หลักการ:
1. **Breakpoints (จุดตัดขนาดจอใน Tailwind CSS)**:
   - ค่าเริ่มต้น = **มือถือ** (`< 640px`), `sm:` = `≥ 640px`, `md:` = **iPad แนวตั้ง** (`≥ 768px`), `lg:` = **iPad แนวนอน / คอมพิวเตอร์** (`≥ 1024px`)
   - *ตัวอย่างจริงในโค้ดเรา*: `hidden lg:flex` (แสดง Sidebar ด้านซ้ายเฉพาะจอคอม) คู่กับ `lg:hidden` (แสดงแถบล่างเฉพาะมือถือ/iPad) และ `grid lg:grid-cols-12` (มือถือซ้อน 1 คอลัมน์, คอมแบ่งซ้าย 7 : ขวา 5)
2. **Mobile-First**: ออกแบบให้จอเล็กสุด (`~375px`) กดง่ายไม่ล้นจอก่อน แล้วค่อยเติม `md:` / `lg:` ขยายเป็นหลายคอลัมน์
3. **Fluid Layout**: ใช้ `w-full max-w-5xl` + CSS Grid/Flexbox แทนความกว้างพิกเซลตายตัว ทำให้หมุนจอแนวตั้ง/แนวนอนแล้วไม่พัง
4. **Viewport Meta Tag**: Next.js ใส่ `<meta name="viewport" content="width=device-width, initial-scale=1">` ให้อัตโนมัติ

*วิธีทดสอบทุกเครื่องในคอม (3 วินาที):* เปิดเว็บใน Chrome/Edge → กด **`F12`** → กด **`Ctrl + Shift + M`** → สลับดู `iPhone`, `iPad Air`, และกดหมุนจอ (Rotate) ได้ทันที!

## 4. ทำไมต้องรัน SQL เฉพาะตอนเปลี่ยนโครงสร้างตาราง?
- โค้ด (GitHub → Vercel) แยกจากฐานข้อมูล (Supabase PostgreSQL) เพื่อความปลอดภัยไม่ให้โค้ดบั๊กลบข้อมูลผู้ใช้จริงหาย
- **แก้หน้าเว็บ, สี, ข้อสอบ, ทฤษฎี, สูตร, แก้บั๊ก → ไม่ต้องรัน SQL เลย!**
- รันเฉพาะตอนเปลี่ยน Schema เท่านั้น: v1 (สร้าง 5 ตาราง), v2 (เพิ่มคอลัมน์แผนสอบ), v3 (ขยาย `CHECK` ให้รับ `speaking`/`writing`) — หลังจากนี้แทบไม่ต้องรัน SQL อีกแล้ว

## 5. แผนงานรอบถัดไป (Pending — รอทำ `/grill-me`)
- [ ] **Responsive มือถือ & iPad Bottom Bar**: ออกแบบเมนูมือถือ/iPad ให้ไม่เบียดและมี Leaderboard ครบ
- [ ] **ระบบจูงใจให้ Login (Login Incentives)**: เช่น Welcome Bonus `+100 XP`, Streak Freeze, ป้าย/อันดับรวมคณะ KMITL, Soft Gate (Guest ลอง Unit 1 / Login ปลดล็อกครบ), หรือ Smart Contextual Nudges
- [ ] **ตรวจสอบ PR จากเพื่อน (`frontend`)**: หลังเพื่อนนำ `docs/FRONTEND_HANDOFF_V3.md` ไปแต่งสวยต่อแล้ว

---

# ภาคผนวก 3: อัปเดต v3.2 (Epic 3D KMITL Splash Screen — Merge ขึ้น `main` แล้ว)

- **สิ่งที่เพิ่ม/แก้ไข (Frontend 100% — ไม่แตะ Backend/DB)**:
  - **`public/kmitl-logo.jpg`**: ตราพระมหามงกุฎ สจล. (ใช้ทั้งบนเหรียญ 3D และกรอบวงกลมบน Navbar)
  - **`src/components/SplashLogo3D.tsx` + แพ็กเกจ `three`**: สร้างเหรียญตรา สจล. 3D แท้ด้วย WebGL (Three.js) มี **Procedural Bump Map** ให้นูนสะท้อนแสง + วงแหวนโคจร 2 ชั้น + ลูกแก้ว 6 ทักษะ + อนุภาค 110 ดวง ปรับจูนลื่น 60 FPS (`512/256`, `pixelRatio ≤ 1.5`) พร้อม CSS 3D Fallback อัตโนมัติ
  - **`src/components/SplashScreen.tsx` + `src/app/globals.css` + `src/app/layout.tsx`**: ฉากเปิดตัว **Zero-Flash** ตั้งแต่เฟรม 0 (โทน Warm Obsidian `#120D0A` → ส้ม KMITL `#F26522` → สว่างจางเข้า `#FFFBF7`), รอสัญญาณ `onReady` จาก 3D ค่อยนับเวลา ~4.25 วินาที, ชื่อ **`KMITL TOEIC & ExitExam`**, เล่นเมื่อเปิดเว็บหรือกด F5 (ไม่เด้งซ้ำตอนกดเปลี่ยนหน้าภายในเว็บ), กดปุ่ม `ข้าม (Skip)` หรือ `Esc` ได้ทันที
  - **`src/components/Navbar.tsx`**: เปลี่ยนโลโก้หัวเมนูเป็นตรา สจล. วงกลม (คง Mobile Bottom Bar 6 แท็บเดิมของเพื่อนไว้ 100%)
  - **`docs/USER_GUIDE_FROM_ZERO.md`**: เพิ่มคู่มือภาษาคนเริ่มจาก 0 อธิบายทุกฟีเจอร์และวิธีเล่นทุกหน้าในเว็บ
- **จุดแก้สดหน้างานเพิ่ม (v3.2)**:
  - เปลี่ยนสีขอบเหรียญ / ความเร็วหมุน / จำนวนอนุภาค 3D: เปิด `src/components/SplashLogo3D.tsx` → แก้ก้อน `SCENE_CONFIG` ด้านบนสุดของไฟล์
  - เปลี่ยนข้อความหรือระยะเวลาหน้า Splash: เปิด `src/components/SplashScreen.tsx` → แก้ `holdAtMs` / `exitAtMs` หรือข้อความใน `<h1>`
