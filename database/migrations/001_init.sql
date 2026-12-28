-- Migration 001: Initial schema & lookup indexes for INSTA_AUTOMATION
BEGIN;

CREATE INDEX IF NOT EXISTS idx_workflows_account_active
  ON workflows (account_id, is_active);

CREATE INDEX IF NOT EXISTS idx_workflows_keyword_lower
  ON workflows (LOWER(keyword));

CREATE INDEX IF NOT EXISTS idx_dm_logs_workflow_time
  ON dm_logs (workflow_id, dispatched_at DESC);

CREATE INDEX IF NOT EXISTS idx_waitlist_leads_created
  ON waitlist_leads (created_at DESC);

COMMIT;
