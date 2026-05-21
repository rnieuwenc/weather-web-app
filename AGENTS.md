# AGENTS — AI Coding Agent Guidance

Purpose: concise instructions to help AI coding agents be immediately productive in this repository.

Project at a glance
- Small static weather web app. See the main project doc: [README.md](README.md).

Quick run (local)
- Open [index.html](index.html) in a browser for a quick preview.
- For a local server (recommended):

```bash
python -m http.server 8000
# or
npx http-server -p 8000
```

Key files
- `index.html`: app shell and markup — modify structure here.
- `script.js`: core client-side logic and API calls.
- `styles.css`: presentation and layout.
- `README.md`: high-level project goals and notes — link to it rather than copying content.

Agent conventions (keep it short and actionable)
- Minimal edits: prefer small, reviewable changes focused on a single concern.
- Link, don't embed: reference existing docs (README.md) rather than duplicating them.
- No new heavy tooling: avoid adding build systems or large dependencies unless requested.
- Secrets: never add API keys or secrets to the repo. Ask the user how to handle secrets.
- API calls: if adding external API usage, include fallback/mock data for local development.
- Accessibility: prefer semantic HTML and sensible ARIA where applicable.

Testing & CI
- There are no automated tests or CI configured. If you add tests, include simple run instructions in README.md.

When in doubt
- Ask a short clarifying question rather than making large assumptions (e.g., which weather API, API keys, deployment target).

Next steps (suggested agent customizations)
- Create a small skill to run the local server and open the app in the browser.
- Add a short checklist for PRs (screenshots, run steps, concise description).
# AGENTS

This repository is a small static weather web app.

## Key points for AI agents

- The app is fully static: `index.html`, `styles.css`, and `script.js`.
- No build tools, package manager, or test framework are present.
- The app uses the free Open-Meteo APIs:
  - Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
  - Forecast: `https://api.open-meteo.com/v1/forecast`
- The weather logic and UI mapping are implemented in `script.js`.
- The app is intended to run locally by opening `index.html` or by serving the folder with a simple HTTP server.

## Run locally

- Directly open `index.html` in a browser.
- Or from the project root:
  ```bash
  python -m http.server 8000
  ```
- Or use VS Code Live Server.

## What agents should do first

- Inspect `index.html` for layout and content structure.
- Inspect `styles.css` for the visual theme and responsive behavior.
- Inspect `script.js` for weather fetching, display logic, and weather code mapping.

## Useful guidance

- Avoid introducing unnecessary build complexity.
- Keep enhancements compatible with a static web app.
- When modifying weather output, update the `weatherCodeMap` mapping in `script.js`.
- Preserve the app's bright, colorful visual style.

## Documentation

- See `README.md` for feature summary and local run instructions.
