# Walsh Kang — Complete NYC Map Portfolio & Dedicated Resume

**Live Site:** [www.walshkang.com](https://www.walshkang.com)

A zero-build, two-page static personal website built with semantic HTML, inline CSS, vanilla ES6 JS, and MapLibre GL JS + OpenFreeMap Positron vector tiles:

- `index.html` — Complete NYC interactive map (commercial POIs stripped), selective subway trunk surfacing across all 11 NYC subway groups (`data/subway-lines.geojson`, `data/subway-stops.json`), and 3 pinned personal AI/systems projects (**Last Mile**, **GradeLine**, **Acerca**).
- `resume.html` — Standalone, chronological, 1-page `@media print` ready strategy consulting resume with JSON-LD, `Download PDF ↓`, `Copy as Markdown`, and `← Map`.
- `worker/` — Optional demand-driven Cloudflare Worker (`GET /api/trains?feeds=...`) decoding all 9 keyless MTA GTFS-Realtime feeds with automatic client-side Scheduled fallback.
- `.github/workflows/deploy.yml` — Publishes static root files directly to GitHub Pages.
