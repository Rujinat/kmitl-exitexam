# KMITL TOEIC & ExitExam (v3.2)

เว็บแอปพลิเคชันฝึกภาษาอังกฤษสำหรับสอบ **TOEIC Exit Exam (KMITL)** ผสาน **Bento Dashboard สไตล์ Migii TOEIC** กับ **Gamification สไตล์ Duolingo** ในโทนสีส้มพระจอมเกล้าฯ (`#F26522`) ครบทั้ง **6 ทักษะ** พร้อมหน้าเปิดตัว **3D เหรียญตราพระมหามงกุฎ สจล.** และ Deploy Public ฟรี 100%

🌐 **Live Demo**: `https://kmitl-exitexam.vercel.app`

## จุดเด่นของระบบ (v3.2 ล่าสุด)
- **3D KMITL Splash Intro (Three.js 60 FPS)**: หน้าเปิดตัวเหรียญตราพระมหามงกุฎ สจล. 3D เมทัลลิกแบบ Zero-Flash (~4.25 วิ) เล่นทุกครั้งที่เปิดเว็บหรือกด F5 (ไม่โผล่ซ้ำตอนเปลี่ยนหน้าในเว็บ) พร้อมปุ่ม `ข้าม (Skip)`
- **Onboarding & Placement Mini-Test 10 ข้อ (`/onboarding`)**: เลือกวันสอบ (`D-xx`) + เป้าคะแนน + คำนวณความเข้มข้นรายวันอัตโนมัติ (Daily Goal) + ผลลัพธ์วงแหวน Gauge ล้อม Radar Chart 6 แฉก
- **6 ทักษะเต็มระบบ & Session เรียนก่อนทำโจทย์ (`/practice/[skill]`, `/learn/[lessonId]`)**: Listening, Reading, Grammar, Vocab, Speaking (ไมค์ Web Speech Recognition + พิมพ์สำรอง), Writing (ตรวจคำสำคัญ & จำนวนคำสด) รวม **24 ด่าน / 120 ข้อ** พร้อม **Mini-Lesson 1 นาทีครบทุกด่าน**
- **คลังทฤษฎี 10 บท (`/theory`)**: รวม `V. to be & S-V Agreement`, `Pronouns & Articles`, `Part of Speech`, `Tenses`, `Connectors`, และกลยุทธ์ Listening/Reading/Speaking/Writing
- **84 Flashcards (`A1 → B1+`) & Mistake Vault**: การ์ดคำศัพท์ 3D พลิกได้พร้อมเสียงอ่าน เริ่มจากระดับ **`A1 (เริ่มต้น)`** 20 คำ + คลังซ่อมข้อที่เคยตอบผิด (+10 XP/ข้อ)
- **Mock Exam Suite 20 ข้อ (`/mock`) & Real-time Leaderboard (`/leaderboard`)**: สอบจำลองจับเวลาแยกทักษะ + แข่งคะแนน Weekly / All-Time + โอนแต้ม Guest อัตโนมัติเมื่อล็อกอิน Google

## เริ่มต้นใช้งานบน Localhost
```bash
npm install
npm run dev
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## เอกสารประกอบสำหรับทีม
- [docs/USER_GUIDE_FROM_ZERO.md](./docs/USER_GUIDE_FROM_ZERO.md) — **คู่มือการใช้งานเว็บฉบับภาษาคนเริ่มจาก 0** (อธิบายทุกหน้าและวิธีเล่นครบทุกโหมด)
- [docs/COMPLETE_MANUAL_FROM_ZERO.md](./docs/COMPLETE_MANUAL_FROM_ZERO.md) — **คู่มือเทคนิคฉบับเต็มเริ่มจาก 0** (อธิบายทุกไฟล์, เหตุผล Tech Stack, สูตรคำนวณ, DB/RLS, RWD 101, 22 Q&A พรีเซนต์, โจทย์แก้สด)
- [docs/FRONTEND_HANDOFF_V3.md](./docs/FRONTEND_HANDOFF_V3.md) — สรุปส่งต่อเพื่อนฝั่ง Frontend (รวมอัปเดต v3 → v3.2)
- [BLUEPRINT.md](./BLUEPRINT.md) — แบบร่างสถาปัตยกรรม + Changelog v1 → v3.2
- [docs/GITHUB_TEAM_GUIDE.md](./docs/GITHUB_TEAM_GUIDE.md) — คู่มือ Git 3 Branch & สเปกงานฝั่ง Frontend
- [docs/DEPLOY_GUIDE.md](./docs/DEPLOY_GUIDE.md) — คู่มือ Deploy ฟรี (Supabase + Migration v2/v3 + Google Login + Vercel)
- [docs/PRESENT_CHEATSHEET.md](./docs/PRESENT_CHEATSHEET.md) — คู่มือพรีเซนต์และแก้โค้ดหน้างานโดยไม่ใช้ AI
