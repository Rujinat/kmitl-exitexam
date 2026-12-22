# คู่มือ Deploy ฟรี 100% (Localhost + Supabase + Google Login + Vercel)

โปรเจกต์นี้รองรับทั้ง **รันบน `localhost:3000` ส่งอาจารย์** และ **Deploy เป็น Public URL ฟรี 100%** ให้เพื่อนทั้งห้องและอาจารย์เข้าเล่นแข่ง Leaderboard สดๆ ได้จริง

---

## ส่วนที่ 1: รันบน Localhost (ส่งอาจารย์ได้ทันที ไม่ต้องตั้งค่าอะไรเพิ่ม)

```powershell
npm install
npm run dev
```
เปิด `http://localhost:3000` ได้เลย (ทำงานครบทุกฟีเจอร์ในโหมด Guest / LocalStorage + Demo Leaderboard)

---

## ส่วนที่ 2: ตั้งค่าฐานข้อมูล + Login ฟรีบน Supabase (5 นาที)

1. สมัครและเข้า [supabase.com](https://supabase.com) (ฟรี ไม่ต้องผูกบัตร) → กด **New project**
2. ตั้งชื่อ `kmitl-toeic-quest`, ตั้ง Database Password, เลือก Region **Singapore** → กด **Create new project**
3. สร้างตารางฐานข้อมูล (หรืออัปเดตคอลัมน์ v2):
   - ไปที่เมนู **SQL Editor** (แถบซ้าย) → กด **New query**
   - เปิดไฟล์ `supabase/schema.sql` ในโปรเจกต์ → ก๊อปปี้ทั้งหมดไปวาง → กด **Run**
   - *(สำหรับคนที่สร้างตาราง v1 ไปแล้ว ให้รันเฉพาะ 5 บรรทัดล่างสุด `Migration v2` ใน `supabase/schema.sql` เพื่อเพิ่มคอลัมน์ `exam_date`, `daily_goal_questions`, `daily_questions_done`, `daily_progress_date`, `onboarding_completed` โดยไม่ลบข้อมูลเดิม)*
   - *(สำหรับอัปเกรด v3 ขยายเป็น 6 ทักษะ: รันบล็อก `Migration v3` ท้ายไฟล์ `supabase/schema.sql` เพื่ออัปเดต CHECK constraint ของตาราง `skill_stats` ให้รองรับ `speaking` และ `writing`)*
4. เอา API Keys มาใส่ในโปรเจกต์:
   - ไปที่ **Project Settings → API**
   - คัดลอก **Project URL** และ **anon public key**
   - สร้างไฟล์ `.env.local` ในโฟลเดอร์โปรเจกต์ (ก๊อปจาก `.env.example`):
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
     ```
5. ปิดการรอยืนยันอีเมลตอนสมัคร (ให้เพื่อนสมัครเข้าเล่นได้ใน 5 วิ):
   - ไปที่ **Authentication → Providers → Email** → ปิด **Confirm email** → กด Save

---

## ส่วนที่ 3: เปิดใช้งาน Google Login 1 คลิก (ฟรี 5 นาที)

1. เข้า [console.cloud.google.com](https://console.cloud.google.com) → สร้าง Project ใหม่ชื่อ `KMITL TOEIC Quest`
2. ไปที่ **APIs & Services → OAuth consent screen**:
   - เลือก **External** → กรอก App name (`KMITL TOEIC Quest`) และอีเมลของคุณ → กด Save ต่อไปจนจบ
3. ไปที่ **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized redirect URIs**: ใส่ลิงก์ Callback ของ Supabase:
     `https://<YOUR-SUPABASE-PROJECT-ID>.supabase.co/auth/v1/callback`
   - กด Create → จะได้ **Client ID** และ **Client Secret**
4. กลับมาที่ **Supabase → Authentication → Providers → Google**:
   - เปิด **Enable Sign in with Google**
   - วาง **Client ID** และ **Client Secret** → กด Save
5. ไปที่ **Supabase → Authentication → URL Configuration**:
   - **Site URL**: ใส่ URL เว็บ Vercel ของคุณ (เช่น `https://kmitl-toeic-quest.vercel.app`)
   - **Redirect URLs**: เพิ่มทั้ง `http://localhost:3000/auth/callback` และ `https://kmitl-toeic-quest.vercel.app/auth/callback`

---

## ส่วนที่ 4: Deploy เป็นเว็บ Public ฟรีบน Vercel (2 นาที)

1. Push โค้ดขึ้น GitHub ตามคู่มือ `docs/GITHUB_TEAM_GUIDE.md`
2. เข้า [vercel.com](https://vercel.com) → ล็อกอินด้วย **GitHub** (ฟรี)
3. กด **Add New → Project** → เลือก Repo `kmitl-toeic-quest` → กด **Import**
4. ในหัวข้อ **Environment Variables** เพิ่ม 2 ตัวแปร (ค่าเดียวกับ `.env.local`):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. กด **Deploy** → รอ ~1 นาที จะได้ลิงก์สาธารณะ เช่น `https://kmitl-toeic-quest.vercel.app` ใช้งานจริงได้ทั่วโลกฟรี 100%!
