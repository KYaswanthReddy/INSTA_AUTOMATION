# INSTA_AUTOMATION — Backend

Zero-dependency Node.js (ESM) API server handling Meta webhook verification, Comment-to-DM keyword evaluation, per-account rate-limit guardrails, and early-access waitlist signups.

## Endpoints

- `GET /health` — Service health check
- `GET /api/workflows` — List active Comment-to-DM workflow definitions
- `GET /api/webhooks/instagram` — Meta Graph API webhook verification challenge
- `POST /api/webhooks/instagram` — Evaluate an incoming comment trigger against active workflows
- `POST /api/waitlist` — Validate and queue early-access workspace registrations

## Run Locally

```bash
cd backend
cp .env.example .env
npm start
```
