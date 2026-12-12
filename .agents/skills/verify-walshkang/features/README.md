# walshkang.com verification map

This directory is the maintained feature map for verifying `walshkang.com` across its three audiences: interactive map users, technical/strategy recruiters, and LLM/search agents. Read this index before driving a feature recipe.

## Baseline preconditions

- Stage `_site/` and start an isolated local Worker + Static Assets server at `http://127.0.0.1:8791`:
  `npm run stage && npx wrangler dev --port 8791 --ip 127.0.0.1`
- Run `node .agents/skills/verify-walshkang/scripts/doctor.mjs --url http://127.0.0.1:8791` and require `"ok": true`.
- Set `<EVIDENCE_DIR>` outside the git repo (e.g., `<Artifact Directory Path>/verify-walshkang/`).
- Never attach to an unowned `:8787` instance or commit generated artifacts into the repo.

## Driving conventions

- Drive interactive UI journeys with Antigravity's `browser` subagent (`Model: "flash"`); do not replace browser UI clicks with `curl` or JS DOM setters.
- Drive static HTML, JSON-LD, `llms.txt`, `/api/trains` contract checks, and headless `@media print` PDF page-count checks with `scripts/verify-agent-surface.mjs`.
- Assert non-vacuous visibility (`width > 0 && height > 0`, non-empty text, `0` console/page errors) on every step.
- Prefer accessible names and stable IDs (`#btn-home`, `#btn-layers`, `#btn-reset`, `#btn-drawer-back`, `#btn-text-view`, `#btn-map-return`, `#btn-copy-md`, `#transit-card`, `#train-tooltip`, `#layer-hud`).

## Proof and skip reporting

- UI proof records viewport size, console error count, measured bounding boxes for non-overlap checks, and resulting screenshots.
- Agent/API proof records `agent-surface-report.json` and `resume-print-preview.pdf` (`1` page).
- If upstream MTA feeds fail or return empty outside normal service, record the `Scheduled` fallback explicitly rather than masking the upstream error or falsely claiming `Live MTA`.
- Cleanup kills only the server task/PID started by this run and leaves all artifacts in `<EVIDENCE_DIR>` intact.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior, followed by four H2 sections in order:

1. `Sub-features`
2. `How to get to it (user POV)`
3. `Driving it with <harness>` (starting with `Preconditions:`)
4. `Gotchas`

## Features

- [Interactive NYC Map & Live Trains](./map-trains.md) covers desktop map loading, project pins, `Layers` trunk filtering, 30fps curved train gliding, hover tooltip, and bottom-right GTFS-RT protobuf inspector.
- [Mobile Sheet & Touch HUD](./mobile-sheet.md) covers `375x812` HUD layout, compact mobile `Layers` pill, `.mobile-peek-pills` horizontal scroll + `Reads`, sheet snap states, and `#transit-card` non-overlap.
- [Recruiter Flows & Resume Print](./recruiter-resume.md) covers `Text view` (`← Map`), `Copy as Markdown`, `Experience`, `resume.html`, `Download PDF ↓`, and 1-page Letter `@media print` fit.
- [Agent & Semantic Surface](./agent-surface.md) covers zero-JS HTML DOM order, `Person` + 4 `CreativeWork` JSON-LD, `llms.txt`, `robots.txt`, and `/api/trains` proxy contract + segment coverage.
