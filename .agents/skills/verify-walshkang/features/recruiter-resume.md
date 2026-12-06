# Recruiter Flows & Resume Print

Recruiters can scan all projects in distraction-free `Plain View`, copy clean Markdown summaries, navigate to the standalone zero-JS `resume.html`, download the static PDF, or print `resume.html` onto a single US Letter page.

## Sub-features

- `plain-view` hides the map (`#map`, `#map-hud`, `#btn-layers`), expands `#project-drawer` to `740px` showing all 4 projects + `Reads`, switches `#btn-plain-view` to `← Map`, and recovers live map + trains on return.
- `copy-markdown` exports `#intro-overview` and all 4 project `<article>` entries cleanly from both `index.html` (`Plain View`) and `#resume-root` (`resume.html`).
- `resume-nav` links bidirectionally between `index.html` (`Resume →`) and `resume.html` (`← Map`).
- `resume-pdf-asset` serves `Walsh-Kang-Resume.pdf` (`200`, `application/pdf`).
- `resume-print-fit` formats `resume.html` `@media print` strictly onto `1` US Letter page (`8.5in × 11in`) with `Deloitte Consulting LLP` (`Senior Consultant — Strategy & Transactions`) at the top.

## How to get to it (user POV)

- Click `Plain View` in desktop `#hud-nav` (or `List` on mobile) to read all projects linearly and click `Copy as Markdown`.
- Click `Resume →` in `#hud-nav` or `Complete Consulting Resume →` in the drawer footer to open `resume.html`.
- On `resume.html`, click `Copy as Markdown`, `Print`, or `Download PDF ↓`, or click `← Map` to return.

## Driving it with browser subagent and verify-agent-surface

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.
- Desktop viewport is `1280x800` for browser checks.

- **Plain View alignment & return liveness.** Click `Plain View`. Assert `.mobile-actions` and `#btn-layers` are hidden, `#btn-plain-view` reads `← Map`, `#project-drawer` width equals `740px` (matching `#hud-nav`), `#btn-copy-md` sits on one line (`height <= 40`), and all 4 project headings + `Books I Keep Coming Back To` are visible. Click `← Map` and verify `#map` and live trains resume updating.
- **Resume page & dark contrast.** Navigate to `http://127.0.0.1:8791/resume.html`. Verify `Deloitte Consulting LLP` (`Oct 2026 – Present`) appears at the top of `Experience`, Fiserv bullet reads `GPT-4o and o3`, and in dark mode `.pill-primary` (`Download PDF ↓`) text color computes to `rgb(24, 24, 27)` (`#18181B`) for WCAG AA contrast. Capture a screenshot.
- **Copy & PDF download.** Click `Copy as Markdown` on `resume.html` and assert label feedback (`Copied ✓`), and confirm `Download PDF ↓` resolves `Walsh-Kang-Resume.pdf` (`200`, `application/pdf`).
- **1-page `@media print` proof.** Run `node .agents/skills/verify-walshkang/scripts/verify-agent-surface.mjs --url http://127.0.0.1:8791 --out <EVIDENCE_DIR>` and require `checks.resume.printPageCount === 1` with `resume-print-preview.pdf` saved.

## Gotchas

- `Walsh-Kang-Resume.pdf` is a static file committed in the repo, whereas `Print` (`window.print()`) renders `resume.html`'s live `@media print` stylesheet; verify both separately.
- Editing copy in `resume.html` can push `@media print` onto page 2 if margins or line heights aren't checked against `resume-print-preview.pdf`.
- In `Plain View` on desktop, `#hud-nav .mobile-actions` must stay `display: none` so `Resume →` does not duplicate.
