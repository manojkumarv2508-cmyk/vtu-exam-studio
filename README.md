# VTU Exam Studio (`vtu-exam-studio`)

A focused, editorial black-and-white **VTU Exam Preparation & Multi-Subject Study Workspace** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Neon Postgres**.

Designed around VTU's 5-module, 100-mark exam format (`Answer any FIVE full questions, choosing ONE full question from each module: Q1/Q2, Q3/Q4, Q5/Q6, Q7/Q8, Q9/Q10`), shipping with a complete, textbook-grounded pack for **BAI701 — Deep Learning and Reinforcement Learning** (7th Sem, 2022 Scheme).

---

## Screenshots

### 1. Exam Sprint Workspace (`5h` / `12h` / `24h` / `Must Complete` Plans & Persistent Timer)
![VTU Exam Studio Sprint Workspace](docs/screenshots/sprint-workspace.png)

### 2. Must Complete — Video Passing Package (`35 Questions: Q1.1–Q5.8` + Sandboxed Player)
![VTU Exam Studio Must Complete Video Plan](docs/screenshots/must-complete-video.png)

### 3. Distraction-Free Question Reader (Crash Bullets, PDF Citations & Diagrams)
![VTU Exam Studio Question Reader](docs/screenshots/question-reader.png)

### 4. Verified Past Papers Matrix (`Q.1`–`Q.10` with Cross-Paper Frequency)
![VTU Exam Studio Past Papers](docs/screenshots/past-papers.png)

### 5. 3-Hour 100-Mark Mock Exam Simulator
![VTU Exam Studio 100-Mark Mock Simulator](docs/screenshots/mock-exam.png)

---

## Student Workflow & Study Plans

1. **Step 01 — Pick Your Sprint Clock (`5h` / `12h` / `24h` / `Must Complete`):**
   - **5 Hours (`35+ Pass Lock`):** Ordered easiest/shortest modules first (`Module 2 → Module 5 → Module 1 → Module 3 → Module 4`) so you lock pass-level marks early before tackling heavy RNN math.
   - **12 Hours (`50–60 Target`):** Broad syllabus coverage, diagram/formula recall drills, and timed 10-mark answer writing.
   - **24 Hours (`90+ Mastery`):** Full textbook-wide coverage across all **132 textbook PDF pages**, including alternate OR-branch questions, Ch. 4 Jacobian/Hessian/KKT math, BPTT derivations, and two full 3-hour mock exams.
   - **Must Complete (`Video · 35 IMP Qs`):** 6-hour guided passing package mapped 1-to-1 to all **35 super-important questions (`Q1.1–Q5.8`)**, complete with an embedded sandboxed lecture player (`youtube-nocookie.com`) and Python practicals.
   - **Persistent Cross-Tab Timer:** Keep the sprint clock ticking in the top header while jumping into any question reader or checklist item, plus distraction-free **Focus** mode and block-by-block `EXAM TIP →` cues.

2. **Step 02 — Drill Verified Topics, Equations & Diagrams:**
   - **43 curated BAI701 topics** spanning Modules 1–5 with textbook PDF page citations (`public/textbook-pages/`).
   - **31 textbook PDF figure crops** with click-to-enlarge zoom modal + **15 custom monochrome SVG exam diagrams** (`DiagramRenderer.tsx`).
   - Three-mode Question Reader:
     - **5h Crash Points & Diagram** — key formula bar, numbered high-yield bullets, textbook figure, and must-draw SVG diagram.
     - **Full 10-Mark Exam Answer** — definition, structured exam-writeable theory, equations/Keras & RL Python code blocks, comparison tables, and applications/limits.
     - **My Notes & Revision** — status tracker (`Not Started` → `Completed`), 1–5 confidence rating, bookmarking, next revision date, and personal memory triggers.

3. **Step 03 — Inspect Past Papers & Simulate the 100-Mark Exam:**
   - **4 Complete VTU BAI701 Question Papers** reproduced in `Q.1`–`Q.10` format with Bloom's levels, CO tags, and `Answer ↗` deep links:
     - `Dec 2024 / Jan 2025` (CBCS Scheme)
     - `June / July 2025` (2022 Scheme)
     - `Dec 2025 / Jan 2026` (2022 Scheme)
     - `June / July 2026` (2022 Scheme)
   - **100-Mark 3-Hour Mock Simulator:** Choose one full question per module (`Q1/Q2` … `Q9/Q10`), draft outlines in per-module scratchpads, reveal crash keys, self-grade each module out of 20, and save mock attempts.

---

## Features

- **Editorial Monochrome UI:** Pitch-black `#000000` default dark mode with `#FFFFFF` light mode toggle, crisp `1px` borders, tabular countdown numerals, and subtle CSS motion transitions.
- **Analytics & Progress Export:** Module-by-module completion bars, weak-topic surface, and one-click `.MD` / `.JSON` study progress backup export under **Manage → Progress & Export**.
- **Multi-Subject Markdown & JSON Importer:** Built-in `VTU_ANALYST_PROMPT` and live parser (`src/lib/md-importer.ts`) under **Manage → Add Subject / Prompt** to convert any other VTU subject's textbooks and PYQs into an interactive study pack.
- **Local-First + Optional Commercial SaaS Backend (Neon Postgres + Vercel):**
  - **Local-First Mode:** Works out of the box with zero database setup via `localStorage`.
  - **Neon Postgres Live Mode:** Enables `scrypt` + HMAC-SHA256 cookie auth, **Max-2-Device Session Lock** (`device_sessions`) with session revocation, single-use **License Key Redemption** (`VTU-SUBJECT-XXXXXX`), and a **Seller Admin** panel to issue buyer accounts and license keys.

---

## Tech Stack

- **Framework:** Next.js `16.5.1` (App Router, Turbopack)
- **UI & Styling:** React `19.3.1`, TypeScript `5`, Tailwind CSS `v4`, `lucide-react`
- **Database:** `@neondatabase/serverless` (Neon Postgres, optional for live multi-device sync & licensing)

---

## Local Development

```bash
cd vtu-exam-studio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Testing the Paid Pack Unlock Locally (No Database Required)
1. Click **Account** in the top navigation bar (or switch the subject dropdown to `BAI702`).
2. Open **Unlock Packs (Keys)** and redeem the demo key: `VTU-BAI702-DEMO`.

---

## Deploying to Vercel + Neon Postgres

1. Create a Neon database and execute [`db/schema.sql`](db/schema.sql) once using your **direct (`DATABASE_URL_UNPOOLED`)** connection string in the Neon SQL Editor.
2. Copy [`.env.example`](.env.example) to `.env.local` for local DB testing, and configure the same environment variables in **Vercel → Project Settings → Environment Variables**:
   - `DATABASE_URL` — Neon **pooled** (`-pooler`) connection string
   - `DATABASE_URL_UNPOOLED` — Neon **direct** connection string (used for running `db/schema.sql`)
   - `AUTH_SECRET` — random 32+ byte hex secret (`openssl rand -hex 32`)
   - `ADMIN_SECRET` — admin secret used in **Account → Seller Admin** to issue accounts and license keys
3. Deploy to Vercel or connect this GitHub repository directly in Vercel.

### API Routes

| Route | Purpose |
|---|---|
| `GET /api/health` | Reports `local-first` vs `neon-postgres` runtime mode |
| `POST /api/auth/login` | Authenticates user and enforces max-2-device cap (`device_sessions`) |
| `POST /api/auth/logout` | Revokes the active device session cookie |
| `GET /api/auth/me` | Returns current user, unlocked subjects, and active devices |
| `POST /api/keys/redeem` | Redeems single-use or multi-use subject license keys |
| `POST /api/admin` | Admin-protected endpoint (`ADMIN_SECRET`) to create users & license keys |
| `GET / POST /api/progress` | Syncs question progress, checklists, and mock exam attempts |

---

## Project Structure

```text
vtu-exam-studio/
├── db/
│   └── schema.sql                  # Neon Postgres schema (users, device_sessions, keys, progress)
├── docs/
│   └── screenshots/                # App screenshots rendered in README
├── public/
│   └── textbook-pages/             # 31 cropped BAI701 textbook diagrams (Modules 1–5)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── admin/route.ts      # Create 2-device users & license keys
│   │   │   ├── auth/               # login, logout, me (session & device cap)
│   │   │   ├── health/route.ts     # DB mode check (local-first vs neon-postgres)
│   │   │   ├── keys/redeem/        # License key redemption
│   │   │   └── progress/route.ts   # Sync progress, checklists, and mock attempts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AccountAndStoreModal.tsx
│   │   ├── AnalyticsAndImportView.tsx
│   │   ├── DiagramRenderer.tsx     # 15 monochrome SVG exam diagrams
│   │   ├── MockExamView.tsx
│   │   ├── PastPapersView.tsx
│   │   ├── QuestionBankView.tsx
│   │   ├── StudyTimerCenterpiece.tsx
│   │   └── VtuExamStudio.tsx
│   ├── data/bai701/
│   │   ├── index.ts                # BAI701 free pack + BAI702 commercial demo pack
│   │   ├── papers.ts               # 4 complete VTU BAI701 papers
│   │   ├── plans.ts                # 5h, 12h, 24h & Must Complete plans + checklists
│   │   ├── questions-m1-m2.ts      # Module 1 & Module 2 topic cards
│   │   └── questions-m3-m5.ts      # Module 3, 4 & 5 topic cards
│   ├── lib/
│   │   ├── auth.ts                 # scrypt password hashing & HMAC-SHA256 cookies
│   │   ├── db.ts                   # @neondatabase/serverless helper
│   │   └── md-importer.ts          # Markdown / JSON subject parser & analyst prompt
│   └── types/study.ts
└── .env.example
```

---

## Verification

```bash
cd vtu-exam-studio
npm run lint
npm run build
```
