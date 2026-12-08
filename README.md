# VTU Exam System (`vtu-exam-studio`)

A minimalist, black-and-white **VTU Exam Preparation & Multi-Subject Study Platform** built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Neon Lakebase Postgres**.

Designed around VTU's mandatory 5-module, 100-mark exam format (`Answer any FIVE full questions, choosing ONE full question from each module`), starting with **BAI701 — Deep Learning and Reinforcement Learning**.

---

## Student Workflow (3 Steps)

1. **Step 01 — Pick Your Clock (`5h` / `12h` / `24h`):**
   - **5h Pass-Focused Sprint:** Covers minimum survival concepts and diagrams across all 5 modules.
   - **12h Target Plan (40–60):** Broad coverage, active recall, and timed long-answer drills.
   - **24h Distinction Plan (80+):** Both Q-choices per module, derivations, Python snippets, and full mock simulation.
2. **Step 02 — Drill Verified Questions & SVG Diagrams:**
   - **28 curated topic cards** backed by **4 complete VTU BAI701 papers** (`Dec. 2024/Jan. 2025`, `June/July 2025`, `Dec. 2025/Jan. 2026`, `June/July 2026`).
   - Every card has **5h Crash Bullets & Monochrome SVG Diagram**, **Full 10-Mark Exam Answer** (textbook equations, comparison tables, Keras code), and **Personal Status/Confidence/Notes Tracker**.
3. **Step 03 — Simulate the 100-Mark Exam:**
   - Pick **1 full question per module** (`Q.1` or `Q.2`, ..., `Q.9` or `Q.10`) under a 3-hour countdown, draft outlines, reveal model crash keys, and save self-graded attempts.

---

## Features

- **Black & White Minimalist UI:** Zero gradients, zero visual noise, crisp 1px borders, tabular countdown numerals, and instant Light/Dark toggle + distraction-free Focus Mode.
- **Verified 4-Paper PYQ Matrix:** Reproduces all 4 VTU papers in Q.1–Q.10 format alongside real cross-paper appearance counts (`4/4`, `3/4`, `2/4`, `1/4`).
- **Multi-Subject Markdown & JSON Importer:** Includes a copy-paste AI prompt to extract any other VTU subject's textbooks and PYQs into a live study workspace.
- **Commercial & Anti-Sharing Backend (Neon Postgres + Vercel):**
  - **Local-First Mode** out of the box (`localStorage`) when `DATABASE_URL` is unset.
  - **Neon Postgres Live Mode** with single-user credentials, **Max-2-Device Session Lock** (`device_sessions`), single-use **License Key Redemption** (`VTU-SUBJECT-XXXXXX`), and **Seller Admin** controls.

---

## Project Structure

```text
vtu-exam-studio/
├── db/
│   └── schema.sql                  # Neon Lakebase Postgres schema
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── admin/route.ts      # Create 2-device users & license keys
│   │   │   ├── auth/               # login, logout, me (session & device revocation)
│   │   │   ├── health/route.ts     # DB mode check (local-first vs neon-postgres)
│   │   │   ├── keys/redeem/        # License key redemption
│   │   │   └── progress/route.ts   # Sync question progress & checklists
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AccountAndStoreModal.tsx
│   │   ├── AnalyticsAndImportView.tsx
│   │   ├── DiagramRenderer.tsx     # Monochrome SVG exam diagrams
│   │   ├── MockExamView.tsx
│   │   ├── PastPapersView.tsx
│   │   ├── QuestionBankView.tsx
│   │   ├── StudyTimerCenterpiece.tsx
│   │   └── VtuExamStudio.tsx
│   ├── data/bai701/
│   │   ├── index.ts
│   │   ├── papers.ts               # 4 complete VTU BAI701 papers
│   │   ├── plans.ts                # 5h, 12h, 24h plans & checklists
│   │   ├── questions-m1-m2.ts
│   │   └── questions-m3-m5.ts
│   ├── lib/
│   │   ├── auth.ts                 # scrypt password hashing & HMAC tokens
│   │   ├── db.ts                   # @neondatabase/serverless helper
│   │   └── md-importer.ts          # Markdown / JSON subject parser
│   └── types/study.ts
└── .env.example
```

---

## Local Development

```bash
cd vtu-exam-studio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To test the commercial unlock flow locally without a database:
1. Open **Account** in the top bar → **Unlock Packs (Keys)**.
2. Switch to `BAI702` and redeem `VTU-BAI702-DEMO`.

---

## Deploying to Vercel + Neon Postgres

1. Create a Neon project and run `db/schema.sql` using your **Direct (`DATABASE_URL_UNPOOLED`)** connection string in the Neon SQL Editor.
2. Copy `.env.example` to `.env.local` (for local DB testing) and add the variables in **Vercel → Project Settings → Environment Variables**:
   - `DATABASE_URL` — Neon **pooled** (`-pooler`) connection string
   - `AUTH_SECRET` — random hex string (`openssl rand -hex 32`)
   - `ADMIN_SECRET` — secret used in **Account → Seller Admin** to issue buyer accounts and license keys
3. Deploy with `vercel` or connect your GitHub repository in Vercel.
