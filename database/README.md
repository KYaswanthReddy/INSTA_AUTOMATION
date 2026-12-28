# INSTA_AUTOMATION — Database

PostgreSQL relational schema, migration scripts, and development seed data for storing connected Instagram Creator/Business accounts, Comment-to-DM workflows, delivery audit logs, and waitlist leads.

## Core Tables

- `accounts` — Connected Instagram Professional accounts and encrypted OAuth tokens
- `workflows` — Trigger types (`COMMENT`, `STORY_REPLY`, `LIVE_COMMENT`), keywords, DM templates, and cooldowns
- `dm_logs` — Audit log of queued, sent, and rate-limited automated DMs
- `waitlist_leads` — Early-access workspace signups captured from the homepage

## Apply Locally

```bash
createdb insta_automation
psql -d insta_automation -f database/schema.sql
psql -d insta_automation -f database/migrations/001_init.sql
psql -d insta_automation -f database/seeds/sample_workflows.sql
```
