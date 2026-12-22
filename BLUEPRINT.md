# BLUEPRINT — KMITL TOEIC Quest (A2 → Exit Exam)

## 1. เป้าหมายโปรเจกต์
เว็บแอปฝึกภาษาอังกฤษสำหรับสอบ **TOEIC Exit Exam (KMITL)** สไตล์ **Duolingo** ที่เริ่มจากระดับ **A2** (ไม่เริ่มจาก 0) เน้นความสนุก (Gamification), ใช้งานเตรียมสอบจริงได้, โค้ดอ่านง่ายแก้หน้างานตอนพรีเซนต์ได้โดยไม่พึ่ง AI และ Deploy Public ฟรี 100%

## 2. Tech Stack (100% Free)
- **Framework**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Database & Auth**: Supabase Free Tier (PostgreSQL + Google OAuth + Email/Password)
- **Hosting**: Vercel Free Tier (Public URL + `localhost:3000` ส่งอาจารย์)
- **Audio & FX**: Web Speech API (US/UK Accent + Speed) + Web Audio API (Sound FX)

## 3. ฟีเจอร์หลัก (6 WOW Features)
1. **Duolingo Skill Path**: 4 Units (A2 → A2+ → B1 → B1+/Exam Ready) รวม 16 ด่านย่อย + XP, Streak, Hearts, Combo, Sound FX, เฉลยภาษาไทยพร้อมทริคจำ
2. **Listening Lab ฟรี 100%**: เสียงสำเนียง US/UK ปรับความเร็ว 0.8x / 1.0x / 1.2x + สคริปต์เฉลยหลังตอบ
3. **Smart Readiness & 4-Skill Radar Chart**: ตั้งเป้าคะแนน Exit Exam (450/500/550/600+) + ประเมินคะแนน TOEIC + กราฟเรดาร์ 4 ทักษะ
4. **Mistake Vault & Flashcards**: เก็บข้อตอบผิดอัตโนมัติไว้ซ่อม + Flashcards คำศัพท์ TOEIC 60+ คำ
5. **Timed Mini-Mock Exam**: จำลองสอบจับเวลาจริง + สรุปคะแนนคาดการณ์ + เฉลยทุกข้อ
6. **Leaderboard (This Week & All-Time) + Smart Guest Mode**: แข่งรายสัปดาห์ & รวมตลอดกาล, Guest เห็นอันดับจำลองเทียบตารางจริง + โอน XP ขึ้นบอร์ดอัตโนมัติเมื่อ Login ด้วย Google

## 4. การแบ่งโฟลเดอร์งาน 2 คน
- **คุณ (PM + Backend + DB + Deploy)**: `src/app/api/`, `src/lib/`, `src/data/`, `supabase/`
- **เพื่อน (Frontend)**: `src/components/`, `src/app/(pages)/`, `src/app/globals.css`, `tailwind.config.ts`

## 5. สถานะและเอกสารประกอบ
- คู่มือ Git & GitHub สำหรับทีม 2 คน: `docs/GITHUB_TEAM_GUIDE.md`
- คู่มือ Deploy ฟรี (Supabase + Google Login + Vercel): `docs/DEPLOY_GUIDE.md`
- คู่มือพรีเซนต์และแก้โค้ดหน้างานโดยไม่ใช้ AI: `docs/PRESENT_CHEATSHEET.md`
