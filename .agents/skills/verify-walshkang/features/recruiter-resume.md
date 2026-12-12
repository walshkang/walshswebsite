# Recruiter Flows & Resume Print

Recruiters can switch the interactive map into distraction-free `Text view` (`body.plain`), copy clean Markdown summaries from either `index.html` (`Text view`) or `resume.html`, navigate bidirectionally between `index.html` (`Experience`) and `resume.html` (`← Map`), download the static PDF, or print `resume.html` onto a single US Letter page.

## Sub-features

- `text-view` (`#btn-text-view` in `.drawer-footer`) activates `body.plain`, hides `#map` and `#map-hud`, reveals `#btn-map-return` (`← Map`) inside `#hud-nav`, aligns `#hud-nav` and `#project-drawer` at `740px` desktop width showing all 4 projects + `#reads-list`, and restores map/subway layers on `← Map`.
- `copy-markdown` exports `#intro-overview`, all 4 project `<article>` entries, resume URL, and `#reads-list` from `index.html` (`#btn-copy-md` in `.plain-toolbar`), and exports structured resume sections from `#resume-root` (`resume.html`).
- `resume-nav` links bidirectionally between `index.html` (`Experience` pill in `#hud-nav`, `Experience →` in `.drawer-footer`, `Resume →` in `#intro-overview`) and `resume.html` (`← Map` with `WALSH KANG · EXPERIENCE` breadcrumb).
- `resume-pdf-asset` serves `Walsh-Kang-Resume.pdf` (`200`, `application/pdf`).
- `resume-print-fit` formats `resume.html` `@media print` strictly onto `1` US Letter page (`8.5in x 11in`) with `Deloitte Consulting LLP` (`Senior Consultant — Strategy & Transactions`) at the top.

## How to get to it (user POV)

- Click `Text view` in `.drawer-footer` on `index.html` to read all projects linearly (`body.plain`), click `Copy as Markdown`, or click `← Map` in `#hud-nav` to return.
- Click `Experience` in `#hud-nav` (or `Experience →` / `Resume →` in the drawer) to open `resume.html`.
- On `resume.html`, click `Copy as Markdown`, `Print`, or `Download PDF ↓`, or click `← Map` to return.

## Driving it with browser subagent and verify-agent-surface

Preconditions:

- `http://127.0.0.1:8791` is running and `doctor.mjs` passed with `"ok": true`.
- Desktop viewport is `1280x800` for browser checks.

- **Text view alignment & return liveness.** Click `#btn-text-view` (`Text view` in `.drawer-footer`). Assert `body.plain` activates, `#map` and `#map-hud` (`#btn-layers`) are hidden, `#btn-text-view` is hidden, `#btn-map-return` (`← Map`) and `Experience` appear cleanly in `#hud-nav`, `#project-drawer` and `#hud-nav` both match `740px` width (`navRect.x === drawerRect.x`), `#btn-copy-md` sits on one line (`height <= 40`), and all 4 project headings + `Books I Keep Coming Back To` are visible. Click `#btn-copy-md` (confirms `Copied ✓`), then click `← Map` and verify `#map` and `subway-active` restore cleanly.
- **Resume page & dark contrast.** Click `Experience` (`resume.html`). Verify `WALSH KANG · EXPERIENCE` in `.topbar .nav-left`, `#resume-root` is non-blank (`innerText.length > 500`, height `> 300px`), `Deloitte Consulting LLP` (`Oct 2026 – Present`) appears at the top of `Experience`, Fiserv bullet reads `GPT-4o and o3`, and in dark mode `.pill-primary` (`Download PDF ↓`) computes to `rgb(24, 24, 27)` (`#18181B`) on `#F27B68`. Capture a screenshot.
- **Copy & PDF download.** Click `Copy as Markdown` on `resume.html` and assert label feedback (`Copied ✓`), and confirm `Download PDF ↓` resolves `Walsh-Kang-Resume.pdf` (`200`, `application/pdf`).
- **1-page `@media print` proof.** Run `node .agents/skills/verify-walshkang/scripts/verify-agent-surface.mjs --url http://127.0.0.1:8791 --out <EVIDENCE_DIR>` and require `checks.resume.printPageCount === 1` with `resume-print-preview.pdf` saved.

## Gotchas

- `Walsh-Kang-Resume.pdf` is a static file committed in the repo, whereas `Print` (`window.print()`) renders `resume.html`'s live `@media print` stylesheet; verify both separately.
- Editing copy in `resume.html` can push `@media print` onto page 2 if margins or line heights aren't checked against `resume-print-preview.pdf`.
- Zero-JS mode hides `#btn-text-view` via CSS (`display: none`) until `body.map-ready:not(.plain)` because non-JS browsers already render the semantic linear document without toggling `body.plain`.
