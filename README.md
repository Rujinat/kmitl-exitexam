# KMITL TOEIC Quest (A2 → Exit Exam)

เว็บแอปพลิเคชันฝึกภาษาอังกฤษสำหรับสอบ **TOEIC Exit Exam (KMITL)** สไตล์ **Duolingo** เริ่มต้นที่ระดับ **A2** พร้อมระบบ Gamification, Listening Lab ฟรี 100%, 4-Skill Radar Chart, Mistake Vault, Flashcards, Timed Mini-Mock Exam และ Real-time Leaderboard

## จุดเด่นของระบบ
- **Duolingo-style Skill Path (4 Units / 16 ด่าน)**: เรียงระดับ A2 → A2+ → B1 → B1+/Exam Ready ครบทั้ง Vocab, Grammar, Reading และ Listening
- **Listening Lab (Web Speech API)**: ฝึกฟังสำเนียง US/UK ปรับความเร็ว 0.8x / 1.0x / 1.2x ได้ฟรี 100%
- **Smart Readiness & 4-Skill Radar Chart**: ประเมินคะแนน TOEIC อัตโนมัติเทียบเกณฑ์ Exit Exam ที่ตั้งไว้
- **Mistake Vault & 64 Flashcards**: เก็บข้อตอบผิดอัตโนมัติไว้ซ่อม + การ์ดคำศัพท์ 3D พลิกได้พร้อมเสียงอ่าน
- **Timed Mini-Mock Exam**: จำลองสอบจับเวลาจริงพร้อมเฉลยภาษาไทยและทริคตัดช้อยส์
- **Leaderboard (Weekly & All-Time) + Smart Guest Mode**: ลองเล่นได้ทันที เห็นอันดับจำลอง และโอน XP ขึ้นบอร์ดอัตโนมัติเมื่อล็อกอิน Google

## เริ่มต้นใช้งานบน Localhost
```bash
npm install
npm run dev
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## เอกสารประกอบสำหรับทีม
- [BLUEPRINT.md](./BLUEPRINT.md) — แบบร่างสถาปัตยกรรมภาพรวม
- [docs/GITHUB_TEAM_GUIDE.md](./docs/GITHUB_TEAM_GUIDE.md) — คู่มือ Git & GitHub สำหรับทีม 2 คน
- [docs/DEPLOY_GUIDE.md](./docs/DEPLOY_GUIDE.md) — คู่มือ Deploy Public ฟรี 100% (Supabase + Google Login + Vercel)
- [docs/PRESENT_CHEATSHEET.md](./docs/PRESENT_CHEATSHEET.md) — คู่มือพรีเซนต์และแก้โค้ดหน้างานโดยไม่ใช้ AI
