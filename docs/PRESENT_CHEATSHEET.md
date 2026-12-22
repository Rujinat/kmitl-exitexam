# คู่มือพรีเซนต์ & แก้โค้ดหน้างาน (Blueprint v2 — โดยไม่ต้องใช้ AI)

คู่มือนี้ช่วยให้คุณ (Backend) และเพื่อน (Frontend) อธิบายระบบให้อาจารย์ฟังได้อย่างมั่นใจ และแก้โค้ดสดหน้าห้องได้ภายใน 1 นาที

---

## 1. แผนที่ไฟล์สำคัญ (ใครรับผิดชอบอะไร)

### ฝั่งเพื่อน (Frontend / UI — branch `frontend`)
| ไฟล์ | หน้าที่ |
|---|---|
| `tailwind.config.ts` & `src/app/globals.css` | สีธีม KMITL Orange (`#F26522`) และสไตล์ปุ่ม 3D (`btn-3d-orange`, `btn-3d-green`) |
| `src/components/Navbar.tsx` | เมนูซ้าย (Desktop) / เมนู 5 แท็บด้านล่าง (Mobile) + แถบ Streak, Hearts, XP |
| `src/components/ScoreGaugeRadar.tsx` | วงแหวนคะแนน TOEIC (`10→990`) ล้อม Radar Chart 4 ทักษะ + ป้ายธงเป้าหมาย |
| `src/components/RadarChart.tsx` | กราฟเรดาร์ 4 ทักษะ (Pure SVG) สำหรับหน้า Dashboard |
| `src/components/ListeningPlayer.tsx` | เครื่องเล่นเสียงฝึกฟัง (เลือกสำเนียง US/UK และความเร็ว 0.8x–1.2x) |
| `src/app/page.tsx` | หน้าหลัก Bento Dashboard (ป้าย `D-xx`, คะแนนประมาณการ, Streak, Daily Goal, เส้นทางเรียน, 4 ปุ่มฝึกทักษะ, เตรียมสอบ) |
| `src/app/onboarding/page.tsx` | โฟลว์เข้าครั้งแรก 3 ขั้น: ตั้งวันสอบ & เป้าคะแนน → มินิเทส 10 ข้อ → หน้าผลลัพธ์วงแหวน Radar + ผลรายข้อ 1–10 |
| `src/app/theory/page.tsx` | หน้าทฤษฎีและความรู้พื้นฐาน TOEIC (กรอง 4 ทักษะได้) |
| `src/app/learn/[lessonId]/page.tsx` | หน้าทำข้อสอบในแต่ละด่าน + แถบเฉลยภาษาไทย + หน้าสรุปคะแนน |
| `src/app/dashboard/page.tsx` & `leaderboard/page.tsx` | หน้าวิเคราะห์สถิติและตารางอันดับ Weekly / All-Time + Smart Guest Preview |

### ฝั่งคุณ (Backend / Data / Logic — branch `backend`)
| ไฟล์ | หน้าที่ |
|---|---|
| `src/types/index.ts` | โครงสร้างข้อมูลกลาง (`UserProfile`, `PlacementResult`, `TheoryTopic`, `Question` ฯลฯ) |
| `src/context/AppContext.tsx` | ตัวกลางเชื่อมต่อ State + LocalStorage + Supabase Auth + Guest XP Transfer |
| `src/data/placementTest.ts` | ข้อสอบมินิเทสวัดระดับ 10 ข้อ (Listening 3 / Vocab 2 / Grammar 3 / Reading 2) |
| `src/data/theory.ts` | คลังทฤษฎีความรู้พื้นฐาน TOEIC 6 บท + ตัวอย่างและ TOEIC Hacks |
| `src/data/units.ts` & `questions.ts` | 4 Units / 16 ด่านย่อย + คลังข้อสอบ 80 ข้อ (พร้อมเฉลยภาษาไทย) |
| `src/data/flashcards.ts` & `mockExam.ts` | Flashcards 64 คำ (A2→B1+) และข้อสอบ Mini-Mock 16 ข้อ |
| `src/lib/scoring.ts` | สูตรคำนวณคะแนน TOEIC, วันนับถอยหลัง `D-xx`, และสูตรคำนวณความเข้มข้นรายวัน (`calculateRecommendedDailyGoal`) |
| `src/lib/sound.ts` | เสียงเอฟเฟกต์ (Web Audio API) และเสียงอ่านอังกฤษ US/UK (Web Speech API) |
| `src/lib/storage.ts` | เก็บข้อมูล Guest + ซิงค์ Supabase (รองรับ fallback อัตโนมัติ) + โอนแต้ม Guest เข้าบัญชีจริง |
| `src/app/api/leaderboard/route.ts` | Backend API ดึงอันดับผู้เล่นจาก Supabase (มี Demo Fallback) |
| `supabase/schema.sql` | SQL สร้าง 5 ตารางใน PostgreSQL + RLS + Migration v2 (`exam_date`, `daily_goal_questions`) |

---

## 2. สูตรแก้โค้ดสดหน้างาน 6 โจทย์ยอดฮิต (อาจารย์มักสั่งให้ลองแก้!)

1. **อาจารย์สั่ง: "ลองเปลี่ยนสีหลักของปุ่มหรือธีมเว็บดูหน่อย"**
   - เปิด `src/app/globals.css` → แก้สี `#F26522` ใน `.btn-3d-orange` → กด Save หน้าเว็บเปลี่ยนทันที
2. **อาจารย์สั่ง: "ลองเพิ่มข้อสอบใหม่เข้าไป 1 ข้อในด่านแรก หรือในมินิเทสวัดระดับ"**
   - ด่านแรก: เปิด `src/data/questions.ts` ก๊อปปี้ Object ที่ `lessonId: "u1-l1"`
   - มินิเทสวัดระดับ: เปิด `src/data/placementTest.ts` แล้วเพิ่ม Object ต่อท้ายได้เลย
3. **อาจารย์สั่ง: "สูตรคำนวณความเข้มข้นรายวัน (Daily Goal) คิดจากอะไร?"**
   - เปิด `src/lib/scoring.ts` ฟังก์ชัน `calculateRecommendedDailyGoal`: เอา `(เป้าคะแนน - คะแนนปัจจุบัน) ÷ จำนวนวันก่อนสอบ (D-xx)` เพื่อจัดระดับความเข้มข้นเป็น `10 / 15 / 20 / 30 ข้อต่อวัน`
4. **อาจารย์สั่ง: "ลองเปลี่ยนเป้าคะแนนเริ่มต้น หรือจำนวนข้อต่อวันเริ่มต้น"**
   - เปิด `src/lib/storage.ts` → แก้ `targetScore: 500` หรือ `dailyGoalQuestions: 15` ใน `DEFAULT_APP_STATE`
5. **อาจารย์สั่ง: "ลองเปลี่ยนเวลาจับเวลาของ Mini-Mock Exam จาก 12 นาทีเป็น 5 นาที"**
   - เปิด `src/app/mock/page.tsx` → ค้นหา `12 * 60` → เปลี่ยนเป็น `5 * 60`
6. **อาจารย์สั่ง: "ลองเพิ่มหัวข้อทฤษฎีใหม่ 1 บทในหน้าความรู้พื้นฐาน"**
   - เปิด `src/data/theory.ts` → ก๊อปปี้ 1 Object ใน `THEORY_TOPICS` → เปลี่ยน `id`, `titleTh`, `keyPoints` → กด Save หน้า `/theory` อัปเดตทันที

---

## 3. คำถามที่อาจารย์มักถามตอนพรีเซนต์ (พร้อมคำตอบสั้นกระชับ)

- **ทำไมต้องมีหน้า Onboarding เลือกวันสอบ + มินิเทส 10 ข้อก่อนเข้าหน้าหลัก?**
  > เพื่อวัดระดับผู้เรียนแต่ละคนตั้งแต่ต้น (เริ่มจากระดับ A2) หาจุดอ่อน 4 ทักษะด้วย Radar Chart และคำนวณแผนความเข้มข้นรายวันให้เหมาะกับจำนวนวันที่เหลือก่อนสอบ (`D-xx`) โดยยังมีปุ่มข้ามสำหรับคนที่อยากสำรวจหน้าหลักทันที
- **ทำไมไม่ใช้ไฟล์เสียง MP3 เก็บไว้ในเซิร์ฟเวอร์?**
  > ใช้ Web Speech API ของเบราว์เซอร์ ทำให้ปรับสำเนียง US/UK และปรับความเร็ว `0.8x / 1.0x / 1.2x` ได้แบบไดนามิก ประหยัดพื้นที่และฟรี 100%
- **ถ้าคนเข้าเล่นแบบ Guest แล้วค่อย Login Google แต้มจะหายไหม?**
  > ไม่หายครับ ฟังก์ชัน `mergeGuestIntoCloud` ใน `src/lib/storage.ts` จะโอน XP, วันสอบ, ด่านที่ผ่าน และคลังข้อผิดจาก `localStorage` เข้าบัญชีใน Supabase อัตโนมัติตอน Login
- **Backend และ Database ทำงานยังไง?**
  > ใช้ Next.js API Routes (`src/app/api/`) ร่วมกับ Supabase PostgreSQL (`supabase/schema.sql`) ที่เปิด Row Level Security (RLS) ให้ผู้ใช้แก้ไขได้เฉพาะข้อมูลของตัวเอง แต่แชร์คะแนนบน Leaderboard แบบเรียลไทม์ได้

---

## 4. Changelog & จุดแก้สดเพิ่มสำหรับ Blueprint v3 (เขียนต่อท้ายไม่ลบของเดิม)

- **สิ่งที่เพิ่มใน v3**:
  - ขยายจาก 4 → **6 ทักษะเต็มระบบ** (`listening / reading / grammar / vocab / speaking / writing`) + **Radar Chart 6 แฉก** + **Migration v3** ใน `supabase/schema.sql`
  - **ทฤษฎีเพิ่มเป็น 10 บท** (เพิ่ม `V. to be & S-V Agreement`, `Pronouns & Articles`, กลยุทธ์ Speaking/Writing)
  - **24 ด่าน (120 ข้อ) + Mini-Lesson 1 นาที (`studyGuide`)** ก่อนเริ่มทำข้อสอบทุกด่าน และหน้าเลือก Session `/practice/[skill]`
  - **SpeakingRecorder** (ไมค์ Web Speech Recognition + พิมพ์สำรอง) & **WritingBox** (ตรวจ Keywords + จำนวนคำสด) — ฟรี 100%
  - คืน **Leaderboard** บน Desktop Sidebar และหน้าแรก `/`, เก็บ Mock Exam Suite ของเพื่อน (`8edc339`) ไว้ครบ (รองรับ 20 ข้อ 6 ทักษะ), คงการล็อก `/onboarding` แต่เพิ่ม Modal แก้วันสอบ/เป้าคะแนนบน `/` และ `/dashboard`
  - *หมายเหตุ*: ยังไม่รื้อ Mobile/iPad Bottom Bar (รอ Grill Me รอบถัดไป)
- **โจทย์แก้สดเพิ่ม (v3)**:
  - **เปลี่ยนเกณฑ์ผ่านการพูด (60%)**: เปิด `src/components/SpeakingRecorder.tsx` → ค้นหา `matchPercent >= 60`
  - **เปลี่ยนคำสำคัญ/จำนวนคำในด่านเขียน**: เปิด `src/data/questions.ts` → แก้ `writingKeywords` หรือ `writingMinWords` ของข้อ `q-u*-l6-*`
  - **แก้เนื้อหาบทเรียน Mini-Lesson ก่อนเข้าด่าน**: เปิด `src/data/units.ts` → แก้ฟิลด์ `studyGuide` ของด่านนั้น
  - **แก้บทเรียน `V. to be`**: เปิด `src/data/theory.ts` → ค้นหา `id: "theory-v-to-be"`
