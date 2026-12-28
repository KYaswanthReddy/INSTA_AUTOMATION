# INSTA_AUTOMATION

An official-API-first Instagram workflow automation platform that turns viral Reel comments, Story replies, and Live engagement into instant, rate-limit-safe Direct Message conversations.

---

## The Problem We Are Solving

Creators, educators, and e-commerce brands on Instagram face four recurring growth bottlenecks:

1. **Manual DM Overload on Viral Content**: A single Reel asking followers to "comment GUIDE" can generate hundreds or thousands of comments in minutes — far too many to answer manually.
2. **Lost High-Intent Leads**: Delayed replies (hours later) cause steep drop-offs in link clicks and conversions while follower intent is highest.
3. **Fragile & Unsafe Automation Tools**: Unofficial browser extensions and credential-sharing bots violate platform terms, trigger spam flags, and risk account restrictions.
4. **Zero Funnel Visibility**: Without structured trigger tracking, creators cannot tell which Reel, keyword, or DM template drives actual clicks and signups.

### Our Solution

**INSTA_AUTOMATION** solves this by combining **Meta Graph API webhook ingestion**, **deterministic keyword-to-DM workflow matching**, and a **sliding-window per-account rate limiter** with cooldown pacing — delivering timely, trackable DMs without ever storing Instagram passwords or exceeding API thresholds.

---

## Architecture & Implementation Plan

| Phase | Milestone | Status |
| :--- | :--- | :--- |
| **Phase 1 — Homepage & Live Simulator** | Responsive landing page, dark/light theme, pricing toggle, FAQ, waitlist modal, and interactive Comment-to-DM simulator | Completed (`frontend/`) |
| **Phase 2 — Backend API & Rate Guardrails** | Zero-dependency Node.js HTTP server for Meta webhook verification, keyword matching, waitlist capture, and per-account sliding-window rate limiting | Scaffolded (`backend/`) |
| **Phase 3 — Persistent Database & Analytics** | PostgreSQL schema for accounts, workflows, DM audit logs, and waitlist leads with indexed migrations and seed fixtures | Scaffolded (`database/`) |
| **Phase 4 — OAuth, Queue Workers & AI Fallback** | Encrypted Meta OAuth token lifecycle, async retry queues for rate-limited bursts, and AI intent routing for unmatched questions | Planned |

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, Modular CSS3 (Tokens, Animations), Vanilla ES Modules | Fast, zero-build landing page and live Comment-to-DM workflow simulator |
| **Backend** | Node.js 20+ (Native HTTP & ESM), Sliding-Window Rate Limiter | Webhook challenge verification, trigger evaluation API, and safe DM pacing |
| **Database** | PostgreSQL 15+ (`pgcrypto` UUIDs, indexed SQL migrations) | Durable storage for IG accounts, workflow rules, DM delivery logs, and leads |
| **Platform APIs** | Meta Instagram Graph API (OAuth 2.0 + Webhooks) | Official comment, Story reply, and messaging permissions without password sharing |

---

## Repository Structure

```text
INSTA_AUTOMATION/
├── frontend/                   # Static homepage & interactive simulator
│   ├── assets/                 # SVG favicon, hero grid, Open Graph banner
│   ├── scripts/                # Modular ES scripts (simulator, theme, nav, metrics, waitlist)
│   ├── styles/                 # Design tokens, base, components, sections, animations
│   ├── index.html
│   └── README.md
├── backend/                    # Node.js API & webhook engine
│   ├── src/
│   │   ├── config/env.js       # Environment variable loader
│   │   ├── routes/workflows.js # Trigger matching & waitlist handlers
│   │   ├── services/rateLimiter.js
│   │   └── server.js           # HTTP server (/health, /api/workflows, /api/webhooks/instagram)
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── database/                   # PostgreSQL schema, migrations & seeds
│   ├── migrations/001_init.sql
│   ├── seeds/sample_workflows.sql
│   ├── schema.sql
│   └── README.md
├── LICENSE
└── README.md
```

---

## Local Development

### 1. Frontend
```bash
cd frontend
python3 -m http.server 8080
```
Open `http://localhost:8080`.

### 2. Backend
```bash
cd backend
cp .env.example .env
npm start
```
Health check: `curl http://localhost:4000/health`

### 3. Database
```bash
createdb insta_automation
psql -d insta_automation -f database/schema.sql
psql -d insta_automation -f database/migrations/001_init.sql
psql -d insta_automation -f database/seeds/sample_workflows.sql
```

---

## Verification

```bash
for f in frontend/scripts/*.js backend/src/**/*.js backend/src/*.js; do node --check "$f"; done
```
