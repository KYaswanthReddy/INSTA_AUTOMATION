# INSTA_AUTOMATION

A sleek, interactive homepage for **INSTA_AUTOMATION** — an Instagram workflow automation platform focused on Comment-to-DM funnels, Story reply flows, smart Reel scheduling, and rate-limit-safe creator growth.

## Highlights

- **Interactive Comment-to-DM Simulator**: Test keyword triggers (`GUIDE`, `TEMPLATE`, `DISCOUNT`, or custom keywords), customize DM replies, preview instant delivery in a simulated Instagram Reel + DM drawer, and reset back to defaults in one click.
- **Accessibility & Keyboard Support**: Visible skip-to-content link, active section tracking on scroll, Escape-to-close modal with focus restoration, and `prefers-reduced-motion` support.
- **Dark & Light Theme Toggle**: Persistent theme preference stored in `localStorage`.
- **Responsive Navigation & Mobile Drawer**: Sticky frosted header with keyboard-accessible mobile drawer.
- **Pricing Toggle & Accessible FAQ**: Switch between Monthly and Annual billing with dynamic cadence notes and inspect single-open FAQ answers.
- **Early-Access Workspace Modal**: Client-side validation with toast notifications.

## Project Structure

```text
.
├── assets/
│   ├── favicon.svg
│   └── hero-grid.svg
├── scripts/
│   ├── faq.js
│   ├── main.js
│   ├── metrics.js
│   ├── navigation.js
│   ├── simulator.js
│   ├── theme.js
│   └── waitlist.js
├── styles/
│   ├── animations.css
│   ├── base.css
│   ├── components.css
│   ├── sections.css
│   └── tokens.css
├── index.html
├── LICENSE
└── README.md
```

## Local Preview

Because `scripts/main.js` uses native ES modules (`type="module"`), serve the project over HTTP rather than opening via `file://`:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Verification

- Validate JavaScript modules: `for f in scripts/*.js; do node --check "$f"; done`
- Supports modern Chromium, Firefox, and Safari with `prefers-reduced-motion` respected.
