-- VTU Exam Studio — Lakebase Postgres (Neon) Schema
-- Run this against your DIRECT (unpooled) DATABASE_URL before deploying to Vercel.

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  max_devices INTEGER NOT NULL DEFAULT 2,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS device_sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,
  device_label TEXT NOT NULL,
  user_agent TEXT NOT NULL DEFAULT '',
  last_active_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_device_sessions_user_id ON device_sessions(user_id);

CREATE TABLE IF NOT EXISTS subjects (
  code TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  scheme TEXT NOT NULL DEFAULT '2022 Scheme',
  semester TEXT NOT NULL DEFAULT '7th Sem',
  is_free BOOLEAN NOT NULL DEFAULT FALSE,
  price_inr INTEGER NOT NULL DEFAULT 99,
  pack_json JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS license_keys (
  key_code TEXT PRIMARY KEY,
  subject_code TEXT NOT NULL,
  issued_to_note TEXT NOT NULL DEFAULT '',
  max_redemptions INTEGER NOT NULL DEFAULT 1,
  redeemed_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS user_subject_access (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_code TEXT NOT NULL,
  unlocked_via TEXT NOT NULL DEFAULT 'free',
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, subject_code)
);

CREATE TABLE IF NOT EXISTS user_question_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_code TEXT NOT NULL,
  question_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'not-started',
  confidence INTEGER NOT NULL DEFAULT 0 CHECK (confidence >= 0 AND confidence <= 5),
  bookmarked BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT NOT NULL DEFAULT '',
  last_studied_at TIMESTAMPTZ,
  next_revision_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, subject_code, question_id)
);

CREATE TABLE IF NOT EXISTS user_checklist_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_code TEXT NOT NULL,
  plan_id TEXT NOT NULL,
  item_id TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, subject_code, plan_id, item_id)
);

CREATE TABLE IF NOT EXISTS mock_exam_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_code TEXT NOT NULL,
  paper_id TEXT NOT NULL,
  selected_questions JSONB NOT NULL,
  self_score INTEGER NOT NULL DEFAULT 0,
  max_score INTEGER NOT NULL DEFAULT 100,
  duration_sec INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed BAI701 as free flagship subject
INSERT INTO subjects (code, title, scheme, semester, is_free, price_inr)
VALUES ('BAI701', 'Deep Learning and Reinforcement Learning', '2022 Scheme', '7th Sem', TRUE, 0)
ON CONFLICT (code) DO NOTHING;
