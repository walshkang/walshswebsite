# AGENTS.md — Interactive NYC Map Portfolio & Dedicated Resume (v2)

## Architecture & Hard Rules
- **Two-Page Static Architecture (Zero Frontend Build Pipeline):**
  - `index.html`: Spatial builder showcase featuring MapLibre GL JS (v5.24.1 via CDN) + OpenFreeMap Positron vector tiles, the complete NYC subway GeoJSON network (`data/subway-lines.geojson` & `data/subway-stops.json`) with selective line surfacing (default: **L, A/C/E, N/Q/R/W**; all 11 trunks toggleable), and **3 personal projects** (**Last Mile**, **GradeLine**, **Acerca**) pinned to real NYC neighborhoods (**Williamsburg**, **NYU Stern / Wash Sq**, **Flatiron**).
  - `resume.html`: Standalone, print-ready (`1-page @media print`), zero-JS-required complete strategy consulting resume (`Experience`, `Education`, `Selected Systems`, `Skills & Languages`) with `Download PDF ↓`, `Copy as Markdown`, and `← Map` navigation.
  - **Hard Separation of Concerns:** Never fragment resume bullets or career timeline entries onto map pins or `index.html`; keep `index.html` strictly for the interactive NYC map + 3 projects + `Resume →` link.
- **No Frontend Frameworks or Build Tools:** Pure HTML, inline CSS, vanilla ES6 JS, plus MapLibre GL JS via CDN. No React, Next.js, Tailwind, Vite, or frontend npm build step.
- **Semantic-First DOM Order:**
  - `index.html`: `<head>` (meta, OpenGraph, `Person` + `CreativeWork` JSON-LD, MapLibre CDN, inline CSS) → `<header id="hud-nav">` (`Resume →`, project pills, `Layers`, `Plain View`) → `<main id="project-drawer">` (all 3 project `<article>` elements in real HTML) → `<div id="map" aria-hidden="true">` → `<script>`.
  - `resume.html`: `<header>`, `<main>`, `<section>`, `<time>`, `Person` JSON-LD, `@media print`.
- **Visual System:** Apple Maps-inspired frosted glass (`rgba(255,255,255,0.88)`, `backdrop-filter: blur(12px)`, `border-radius: 14px`, soft shadow), `prefers-color-scheme: dark` support, `@media (prefers-reduced-motion: reduce)` support, WCAG AA (`>= 4.5:1`) contrast.
- **Source of Truth:** Preserve real bio, consulting resume bullets, education, metrics, and links from `Walsh-Kang-Resume.pdf` and `legacy/v2-chassis/src/content/`. Never invent metrics or placeholder projects.
- **Hosting & Edge Backend:**
  - Static files deploy to **GitHub Pages** (`CNAME`: `www.walshkang.com`, `.github/workflows/deploy.yml`).
  - Demand-driven live MTA proxy lives in `worker/` (`GET /api/trains?feeds=...`) supporting all 9 keyless MTA GTFS-RT feeds with silent client-side Scheduled fallback when unavailable.
