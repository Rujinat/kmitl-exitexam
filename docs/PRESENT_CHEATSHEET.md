# คู่มือพรีเซนต์ & แก้โค้ดหน้างาน (โดยไม่ต้องใช้ AI)

คู่มือนี้ช่วยให้คุณ (Backend) และเพื่อน (Frontend) อธิบายระบบให้อาจารย์ฟังได้อย่างมั่นใจ และแก้โค้ดสดหน้าห้องได้ภายใน 1 นาที

---

## 1. แผนที่ไฟล์สำคัญ (ใครรับผิดชอบอะไร)

### ฝั่งเพื่อน (Frontend / UI)
| ไฟล์ | หน้าที่ |
|---|---|
| `tailwind.config.ts` & `src/app/globals.css` | สีธีม KMITL Orange (`#F26522`) และสไตล์ปุ่ม 3D (`btn-3d-orange`, `btn-3d-green`) |
| `src/components/Navbar.tsx` | เมนูด้านซ้าย (Desktop) / เมนูด้านล่าง (Mobile) + แถบ Streak, Hearts, XP |
| `src/components/RadarChart.tsx` | กราฟเรดาร์ 4 ทักษะ (SVG วาดเอง ไม่มีไลบรารีซับซ้อน) |
| `src/components/ListeningPlayer.tsx` | เครื่องเล่นเสียงฝึกฟัง (เลือกสำเนียง US/UK และความเร็ว 0.8x–1.2x) |
| `src/app/page.tsx` | หน้าแรก แผนที่ด่านสไตล์ Duolingo (4 Units / 16 ด่าน) |
| `src/app/learn/[lessonId]/page.tsx` | หน้าทำข้อสอบในแต่ละด่าน + แถบเฉลยภาษาไทย + หน้าสรุปคะแนน |
| `src/app/dashboard/page.tsx` | หน้าวิเคราะห์ความพร้อม Exit Exam + เป้าคะแนน |
| `src/app/leaderboard/page.tsx` | หน้าตารางอันดับ Weekly / All-Time + โหมด Guest Preview |

### ฝั่งคุณ (Backend / Data / Logic)
| ไฟล์ | หน้าที่ |
|---|---|
| `src/types/index.ts` | โครงสร้างข้อมูลกลาง (TypeScript Interfaces) ทั้งหมดของเว็บ |
| `src/data/units.ts` | รายชื่อ 4 Units และ 16 ด่านย่อย + รางวัล XP |
| `src/data/questions.ts` | คลังข้อสอบ 80 ข้อ (พร้อมเฉลยภาษาไทยและทริคจำ) |
| `src/data/flashcards.ts` | คลังคำศัพท์ TOEIC 64 คำ (A2 → B1+) |
| `src/data/mockExam.ts` | ข้อสอบ Mini-Mock Exam 16 ข้อ |
| `src/lib/scoring.ts` | สูตรคำนวณคะแนน TOEIC คาดการณ์, จำนวนดาว (1–3 ดาว) และจุดอ่อน |
| `src/lib/sound.ts` | ระบบเสียงเอฟเฟกต์ (Web Audio API) และเสียงอ่านอังกฤษ (Web Speech API) |
| `src/lib/storage.ts` | ระบบเก็บข้อมูล Guest (LocalStorage) + ซิงค์ขึ้น Supabase + โอนแต้ม Guest เข้าบัญชีจริง |
| `src/app/api/leaderboard/route.ts` | Backend API ดึงอันดับผู้เล่นจาก Supabase (มี Demo Fallback ถ้ายังไม่ต่อ DB) |
| `supabase/schema.sql` | คำสั่ง SQL สร้าง 5 ตารางใน PostgreSQL + สิทธิ์ความปลอดภัย RLS |

---

## 2. สูตรแก้โค้ดสดหน้างาน 5 โจทย์ยอดฮิต (อาจารย์มักสั่งให้ลองแก้!)

1. **อาจารย์สั่ง: "ลองเปลี่ยนสีหลักของปุ่มหรือธีมเว็บดูหน่อย"**
   - เปิด `src/app/globals.css` → แก้สี `#F26522` ใน `.btn-3d-orange` (เช่นเปลี่ยนเป็น `#2563EB` สีน้ำเงิน) → กด Save หน้าเว็บเปลี่ยนทันที
2. **อาจารย์สั่ง: "ลองเพิ่มข้อสอบใหม่เข้าไป 1 ข้อในด่านแรก"**
   - เปิด `src/data/questions.ts` → ก๊อปปี้ Object ข้อสุดท้ายของ `lessonId: "u1-l1"` → เปลี่ยน `id`, `prompt`, `choices`, `correctIndex` → กด Save แล้วรีเฟรชด่านแรก
3. **อาจารย์สั่ง: "ลองเปลี่ยนคะแนน XP ที่ได้จากด่านแรก หรือเปลี่ยนเป้าคะแนนเริ่มต้น"**
   - เปลี่ยน XP ด่าน: เปิด `src/data/units.ts` → แก้ `xpReward: 50`
   - เปลี่ยนเป้าเริ่มต้น: เปิด `src/lib/storage.ts` → แก้ `targetScore: 500` ใน `DEFAULT_APP_STATE`
4. **อาจารย์สั่ง: "ลองเปลี่ยนเวลาจับเวลาของ Mini-Mock Exam จาก 12 นาทีเป็น 5 นาที"**
   - เปิด `src/app/mock/page.tsx` → ค้นหา `12 * 60` (720 วินาที) → เปลี่ยนเป็น `5 * 60`
5. **อาจารย์สั่ง: "สูตรคำนวณคะแนน TOEIC คาดการณ์คิดยังไง?"**
   - เปิด `src/lib/scoring.ts` ให้ดูฟังก์ชัน `calculateEstimatedToeic`: เริ่มฐาน A2 ที่ 350 คะแนน บวกเพิ่มตามความแม่นยำ 4 ทักษะ + จำนวนด่านที่ผ่าน + คะแนนสอบจำลองล่าสุด (ปัดเป็นเลขลงท้าย 0 หรือ 5 เหมือนคะแนน TOEIC จริง)

---

## 3. คำถามที่อาจารย์มักถามตอนพรีเซนต์ (พร้อมคำตอบสั้นกระชับ)

- **ทำไมไม่ใช้ไฟล์เสียง MP3 เก็บไว้ในเซิร์ฟเวอร์?**
  > ใช้ Web Speech API ของเบราว์เซอร์ ทำให้ปรับสำเนียง US/UK และปรับความเร็ว `0.8x / 1.0x / 1.2x` ได้แบบไดนามิก ประหยัดพื้นที่และฟรี 100%
- **ถ้าคนเข้าเล่นแบบ Guest แล้วค่อย Login แต้มจะหายไหม?**
  > ไม่หายครับ ฟังก์ชัน `mergeGuestIntoCloud` ใน `src/lib/storage.ts` จะดึง XP, ด่านที่ผ่าน และคลังข้อผิดจาก `localStorage` มารวมเข้าบัญชีใน Supabase อัตโนมัติตอน Login
- **Backend อยู่ตรงไหนใน Next.js?**
  > อยู่ใน `src/app/api/` (API Routes) และเชื่อมต่อ PostgreSQL + Auth ผ่าน Supabase (`supabase/schema.sql`) โดยใช้ Row Level Security (RLS) ป้องกันไม่ให้ผู้ใช้แก้ข้อมูลของคนอื่นได้
