# Agent & Semantic Surface

Search engines, CLI crawlers, and AI coding agents can read the complete portfolio, structured JSON-LD graph, `llms.txt` index, and live GTFS-RT `/api/trains` feeds without executing browser JavaScript.

## Sub-features

- `zero-js-dom` orders `index.html` semantically (`<header id="hud-nav">` → `<main id="project-drawer">` → `<div id="map">`) with all 4 project `<article>` blocks and `#reads-list` present in raw HTML.
- `json-ld` provides valid `Person` (`Strategy & Applied AI`, `mailto:walsh@walshkang.com`) and 4 `CreativeWork` nodes on `index.html`, plus `Person` (`worksFor: Deloitte Consulting LLP`) on `resume.html`.
- `llms-discovery` serves `/llms.txt` and `/robots.txt` cleanly at HTTP `200` with canonical contact and links.
- `trains-api-contract` serves `/api/trains?feeds=...`, `/api/trains?routes=7` (via `nyct-v2/gtfs`), and `/api/trains?tripId=...&route=...` with `>= 90%` segment curve coverage against `data/mta-segments.json`.
- `assets-isolation` ensures `_site/` exposes only public static files and returns `404` on `/engine.bin`, `/package.json`, `/worker/index.js`, and `/legacy/HeroPM.tsx`.

## How to get to it (user POV)

- Fetch `http://127.0.0.1:8791/`, `/resume.html`, `/llms.txt`, and `/robots.txt` with a plain HTTP client (`curl` or `fetch`, zero JS execution).
- Query `GET /api/trains?feeds=l,ace,nqrw`, `GET /api/trains?routes=7`, and `GET /api/trains?tripId=<id>&route=<route>`.

## Driving it with verify-agent-surface

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.

- **Asset boundary check.** Run `node .agents/skills/verify-walshkang/scripts/doctor.mjs --url http://127.0.0.1:8791`. Confirm `"ok": true` with `200` on public files and `404` on `/engine.bin`, `/package.json`, `/worker/index.js`, and `/legacy/HeroPM.tsx`.
- **Zero-JS HTML, `llms.txt`, JSON-LD & API contract.** Run `node .agents/skills/verify-walshkang/scripts/verify-agent-surface.mjs --url http://127.0.0.1:8791 --out <EVIDENCE_DIR>`. Confirm exit code `0` and `"ok": true` across `indexZeroJs`, `agentDiscovery`, `resume`, and `transitApi`.
- **Proof.** Inspect `<EVIDENCE_DIR>/agent-surface-report.json` to confirm `creativeWorks` lists all 4 projects, `hitRatePct >= 90`, `route7Count >= 0`, and `sampleInspect.entityCount >= 1`.

## Gotchas

- Opening `index.html` over `file://` skips `/api/trains` polling by design and runs in `Scheduled` fallback; always test `/api/trains` against `wrangler dev` (`http://127.0.0.1:<PORT>`).
- GitHub Pages (`.github/workflows/deploy.yml`) serves static files only and has no Worker; `/api/trains` intentionally returns `404` there and falls back to `Scheduled`.
- `7` and `7X` live inside MTA's `nyct-v2/gtfs` (`123456`) feed, not `nyct-v2/gtfs-7`; `verify-agent-surface.mjs` checks `?routes=7` explicitly to guard this mapping.
- Cloudflare Workers Static Assets defaults to `auto-trailing-slash` `html_handling`, serving `307 Temporary Redirect` from `/resume.html` to `/resume` (`200 OK`); HTTP clients must follow redirects (`redirect: "follow"` or `curl -L`).
