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
