# คู่มือ Git & GitHub สำหรับทีม 2 คน (ฉบับ 3 Branch: `main`, `backend`, `frontend`)

โปรเจกต์นี้ใช้ **3 Branch** เพื่อให้ทีม 2 คนทำงานขนานกันได้ง่ายและไม่เกิด Merge Conflict:
- **`main`** — โค้ดเสถียรพร้อมส่ง/Deploy ขึ้น Vercel (ล็อกไว้ให้คุณรีวิวและ Merge คนเดียว)
- **`backend`** (ของคุณ) — แก้เฉพาะ `src/app/api/`, `src/lib/`, `src/data/`, `supabase/`
- **`frontend`** (ของเพื่อน) — แก้เฉพาะ `src/components/`, หน้าเว็บใน `src/app/`, `src/app/globals.css`, `tailwind.config.ts`

---

## ขั้นตอนที่ 1: เชิญเพื่อนเข้ามาร่วมทำงานใน Repo

1. เข้า [github.com/Rujinat/kmitl-exitexam](https://github.com/Rujinat/kmitl-exitexam) → เมนู **Settings** → **Collaborators** (แถบซ้าย)
2. กด **Add people** → พิมพ์ Username หรือ Email GitHub ของเพื่อน → กดเชิญ
3. ให้เพื่อนกด **Accept Invitation** ในอีเมลหรือบน GitHub

---

## ขั้นตอนที่ 2: สิ่งที่เพื่อน (Frontend) ต้องทำในเครื่องของตัวเองครั้งแรก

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

*(ถ้าเชื่อม Supabase แล้ว ให้คุณส่งไฟล์ `.env.local` ให้เพื่อนทางแชทส่วนตัว ห้ามอัปขึ้น GitHub เพราะ `.gitignore` กันไว้ให้แล้ว)*

---

## ขั้นตอนที่ 3: รอบการทำงานประจำวัน (Workflow 3 Branch)

### เวลาเพื่อนแก้หน้าเว็บเสร็จแล้วอยากส่งงาน:
```powershell
git add .
git commit -m "feat(ui): update skill path colors and buttons"
git push origin frontend
```
จากนั้นเข้าหน้า GitHub Repo → กด **Compare & pull request** → ตั้ง **base: `main`** ← **compare: `frontend`** → กด **Create pull request**

### เวลาคุณ (PM / Backend) ทำงานและส่งงาน:
```powershell
git checkout backend
# ...แก้โค้ดฝั่ง Backend...
git add .
git commit -m "feat(api): update leaderboard query"
git push origin backend
```
แล้วเปิด Pull Request จาก **`backend` → `main`** (หรือรีวิว PR ของเพื่อนแล้วกด **Merge pull request** — Vercel จะอัปเดตเว็บจริงให้อัตโนมัติ!)

### ก่อนเริ่มงานวันใหม่ (ดึงโค้ดล่าสุดจาก `main` มาใส่ branch ตัวเอง):
```powershell
git pull origin main
```
*(หากมีไฟล์ชนกัน ให้รีบคุยกับอีกคนก่อนแก้ต่อ)*

---

## กฎทอง 3 ข้อสำหรับมือใหม่
1. **ห้ามแก้โค้ดบน `main` ตรงๆ** — ให้แก้ใน `backend` หรือ `frontend` แล้วค่อย PR เข้า `main`
2. **ห้ามอัปโหลดไฟล์ `.env.local` ขึ้น GitHub** — ระบบ `.gitignore` บล็อกไว้ให้แล้ว
3. **Commit บ่อยๆ พร้อมข้อความสั้นๆ ชัดเจน** เช่น `feat(ui): ...`, `fix(quiz): ...`, `content: add unit 2 questions`
