-- INSTA_AUTOMATION PostgreSQL Schema
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ig_user_id TEXT NOT NULL UNIQUE,
  handle TEXT NOT NULL,
  account_type TEXT NOT NULL CHECK (account_type IN ('CREATOR', 'BUSINESS')),
  access_token_enc TEXT NOT NULL,
  daily_dm_limit INTEGER NOT NULL DEFAULT 500,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workflows (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  trigger_type TEXT NOT NULL CHECK (trigger_type IN ('COMMENT', 'STORY_REPLY', 'LIVE_COMMENT')),
  keyword TEXT NOT NULL,
  dm_message TEXT NOT NULL,
  public_reply TEXT,
  cooldown_seconds INTEGER NOT NULL DEFAULT 4,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dm_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workflow_id UUID NOT NULL REFERENCES workflows(id) ON DELETE CASCADE,
  recipient_handle TEXT NOT NULL,
  trigger_comment TEXT NOT NULL,
  delivery_status TEXT NOT NULL CHECK (delivery_status IN ('QUEUED', 'SENT', 'RATE_LIMITED', 'FAILED')),
  dispatched_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS waitlist_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  handle TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL DEFAULT 'Creator Pro',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
