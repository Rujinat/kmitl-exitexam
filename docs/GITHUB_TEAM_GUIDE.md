# คู่มือ Git & GitHub สำหรับทีม 2 คน (ฉบับคนไม่เคยใช้เลย)

โปรเจกต์นี้แบ่งโฟลเดอร์ให้ชัดเจนเพื่อไม่ให้โค้ดชนกัน (Merge Conflict):
- **คุณ (PM + Backend + DB + Deploy)**: แก้เฉพาะ `src/app/api/`, `src/lib/`, `src/data/`, `supabase/`
- **เพื่อน (Frontend)**: แก้เฉพาะ `src/components/`, `src/app/(pages)/` (`page.tsx`, `learn/`, `dashboard/`, `flashcards/`, `mistakes/`, `mock/`, `leaderboard/`), `src/app/globals.css`, `tailwind.config.ts`

---

## ขั้นตอนที่ 1: คุณ (PM) สร้าง Repo บน GitHub และอัปโหลดโปรเจกต์ขึ้นครั้งแรก

1. เข้า [github.com](https://github.com) → กดปุ่ม **`+` (มุมขวาบน) → New repository**
2. ตั้งชื่อ เช่น `kmitl-toeic-quest` → เลือก **Public** (หรือ Private ก็ได้) → **ไม่ต้องติ๊ก** Add a README → กด **Create repository**
3. ก๊อปปี้ลิงก์ URL ของ Repo (เช่น `https://github.com/YOUR_USERNAME/kmitl-toeic-quest.git`)
4. เปิด Terminal ในโฟลเดอร์โปรเจกต์ แล้วรันทีละบรรทัด:

```powershell
git add .
git commit -m "init: setup KMITL TOEIC Quest project"
git remote add origin https://github.com/YOUR_USERNAME/kmitl-toeic-quest.git
git push -u origin main
```

5. สร้าง Branch `dev` สำหรับรวมงานของทั้ง 2 คน:

```powershell
git checkout -b dev
git push -u origin dev
```

---

## ขั้นตอนที่ 2: เชิญเพื่อนเข้ามาร่วมทำงานใน Repo

1. ในหน้า GitHub Repo → ไปที่เมนู **Settings** → **Collaborators** (แถบซ้าย)
2. กด **Add people** → พิมพ์ Username หรือ Email GitHub ของเพื่อน → กดเชิญ
3. ให้เพื่อนกด **Accept Invitation** ในอีเมลหรือบน GitHub

---

## ขั้นตอนที่ 3: สิ่งที่เพื่อน (Frontend) ต้องทำในเครื่องของตัวเองครั้งแรก

1. ติดตั้ง **Node.js (LTS)** และ **Git** ในเครื่อง (ถ้ายังไม่มี)
2. เปิด Terminal ในโฟลเดอร์ที่อยากเก็บงาน แล้วรัน:

```powershell
git clone https://github.com/YOUR_USERNAME/kmitl-toeic-quest.git
cd kmitl-toeic-quest
git checkout dev
npm install
npm run dev
```

3. เปิดเบราว์เซอร์ไปที่ `http://localhost:3000` — เว็บจะขึ้นทันที!
4. สร้าง Branch ส่วนตัวของเพื่อนสำหรับแก้ Frontend:

```powershell
git checkout -b feat/frontend-ui
```

*(ถ้าเชื่อม Supabase แล้ว ให้คุณส่งไฟล์ `.env.local` ให้เพื่อนทางแชทส่วนตัว ห้ามอัปขึ้น GitHub เพราะ `.gitignore` กันไว้ให้แล้ว)*

---

## ขั้นตอนที่ 4: รอบการทำงานประจำวัน (Workflow ไม่ให้โค้ดชนกัน)

### เวลาเพื่อนแก้หน้าเว็บเสร็จแล้วอยากส่งงาน:
```powershell
git add .
git commit -m "feat(ui): update skill path colors and buttons"
git push -u origin feat/frontend-ui
```
จากนั้นเข้าไปที่หน้า GitHub Repo → จะเห็นปุ่มเขียว **Compare & pull request** → ตั้ง **base: `dev`** ← **compare: `feat/frontend-ui`** → กด **Create pull request**

### เวลาคุณ (PM) ตรวจงานเพื่อนและรวมเข้า `dev`:
1. เข้าหน้า **Pull Requests** บน GitHub → กดดูไฟล์ที่เพื่อนแก้ (แท็บ **Files changed**)
2. ถ้าเรียบร้อย กด **Merge pull request**
3. เมื่อพร้อมปล่อยขึ้นเว็บ Public จริง (Vercel): เปิด Pull Request จาก **`dev` → `main`** แล้วกด Merge → Vercel จะอัปเดตเว็บจริงให้อัตโนมัติใน 1 นาที!

### เวลาทั้ง 2 คนจะเริ่มงานวันใหม่ (ดึงโค้ดล่าสุดก่อนเสมอ!):
```powershell
git checkout dev
git pull origin dev
```
แล้วค่อยสลับกลับไป Branch งานของตัวเอง (`git checkout feat/frontend-ui` หรือ `git checkout feat/backend-api`) และดึงการอัปเดตล่าสุดเข้ามา:
```powershell
git merge dev
```

---

## กฎทอง 3 ข้อสำหรับมือใหม่
1. **ห้ามแก้โค้ดบน `main` ตรงๆ** — ให้แก้ใน `feat/...` แล้วค่อย PR เข้า `dev` → `main`
2. **ห้ามอัปโหลดไฟล์ `.env.local` ขึ้น GitHub** — ระบบ `.gitignore` บล็อกไว้ให้แล้ว
3. **Commit บ่อยๆ พร้อมข้อความสั้นๆ ชัดเจน** เช่น `feat(ui): ...`, `fix(quiz): ...`, `content: add unit 2 questions` (อาจารย์จะเห็นประวัติการทำงานกลุ่มสวยมาก!)
