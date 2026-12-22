# KMITL TOEIC Quest (A2 → Exit Exam) — v2

เว็บแอปพลิเคชันฝึกภาษาอังกฤษสำหรับสอบ **TOEIC Exit Exam (KMITL)** ผสาน **Bento Dashboard สไตล์ Migii TOEIC** กับ **Gamification สไตล์ Duolingo** ในโทนสีส้มพระจอมเกล้าฯ (`#F26522`) เริ่มต้นที่ระดับ **A2** พร้อม Deploy Public ฟรี 100%

🌐 **Live Demo**: `https://kmitl-exitexam.vercel.app`

## จุดเด่นของระบบ (Blueprint v2)
- **Onboarding & Placement Mini-Test 10 ข้อ (`/onboarding`)**: เลือกวันสอบ (`D-xx`) + เป้าคะแนน + คำนวณความเข้มข้นรายวันอัตโนมัติ (Daily Goal) + มินิเทส 10 ข้อแสดงผลด้วย **วงแหวน Gauge (`10→990`) ล้อม Radar Chart 4 ทักษะ** และผลรายข้อ `1–10`
- **Bento Home Dashboard (`/`)**: แสดง `D-xx`, คะแนนประมาณการ, Streak, Daily Goal, เรียนตามเส้นทาง (4 Units / 16 ด่าน), 4 ปุ่มฝึกแยกทักษะ (`การฟัง / การอ่าน / ไวยากรณ์ / คำศัพท์`), ประวัติ และสมุดบันทึก
- **Listening Lab (Web Speech API)**: ฝึกฟังสำเนียง US/UK ปรับความเร็ว 0.8x / 1.0x / 1.2x ได้ฟรี 100%
- **ทฤษฎีความรู้พื้นฐาน (`/theory`)**: สรุปสูตร TOEIC A2→B1+ 6 บทพร้อมทริคตัดช้อยส์
- **Mistake Vault & 64 Flashcards**: เก็บข้อตอบผิดอัตโนมัติไว้ซ่อม (+10 XP) + การ์ดคำศัพท์ 3D พลิกได้พร้อมเสียงอ่าน
- **Timed Mini-Mock Exam (`/mock`)**: จำลองสอบจับเวลาจริง 16 ข้อพร้อมเฉลยภาษาไทยทุกข้อ
- **Leaderboard (Weekly & All-Time) + Smart Guest Mode (`/leaderboard`)**: ลองเล่นได้ทันที เห็นอันดับจำลอง และโอน XP ขึ้นบอร์ดอัตโนมัติเมื่อล็อกอิน Google

## เริ่มต้นใช้งานบน Localhost
```bash
npm install
npm run dev
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## เอกสารประกอบสำหรับทีม
- [docs/COMPLETE_MANUAL_FROM_ZERO.md](./docs/COMPLETE_MANUAL_FROM_ZERO.md) — **คู่มือฉบับเต็มเริ่มจาก 0** (อธิบายทุกไฟล์, เหตุผล Tech Stack, สูตรคำนวณ, DB/RLS, 20 Q&A พรีเซนต์, 10 โจทย์แก้สด)
- [BLUEPRINT.md](./BLUEPRINT.md) — แบบร่างสถาปัตยกรรม v2
- [docs/GITHUB_TEAM_GUIDE.md](./docs/GITHUB_TEAM_GUIDE.md) — คู่มือ Git 3 Branch & สเปกงานฝั่ง Frontend สำหรับเพื่อน
- [docs/DEPLOY_GUIDE.md](./docs/DEPLOY_GUIDE.md) — คู่มือ Deploy ฟรี (Supabase + Migration v2 + Google Login + Vercel)
- [docs/PRESENT_CHEATSHEET.md](./docs/PRESENT_CHEATSHEET.md) — คู่มือพรีเซนต์และแก้โค้ดหน้างานโดยไม่ใช้ AI
