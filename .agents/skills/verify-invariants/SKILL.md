---
name: verify-invariants
description: "Verify formal motion, concurrency, and cache-coalescing invariants directly against trains.js and worker/index.js. Use when modifying live train smoothing, reconcileTrains, reduced-motion transitions, or /api/trains Worker caching."
---

# Verify Core State & Cache Invariants

Tool choice: **Node.js 20 exhaustive trace & concurrency harness directly against real `trains.js` and `worker/index.js`** (`tlc`, `apalache-mc`, and `z3` are not installed; Node 20 runs directly on the project's actual JS/ESM implementation with zero external setup rather than an unlinked hand model).

## Coverage Record

- **Last verified commit:** `40c5519` (Phase 6 cleanup sync on working tree)
- **Covered code:**
  - `trains.js`: `buildPolySegment`, `interpolateSegment`, `computeRawT`, `findSegment`, `reconcileTrains`, `buildFeatures`, `poll`, `applyFilters`
  - `worker/index.js`: `resolveFeedKeys`, `getFeedEntry`, `decodeFeedMessage`, `extractFeedTrips`, `materializeTrains`, `fetch`

When edits touch any function above after the commit above, run this skill and update the verified commit only once the verifier passes cleanly.

## Run Command

```bash
node .agents/skills/verify-invariants/scripts/verify-invariants.mjs
```

Expected exit code `0` and `"ok": true` JSON output (`< 1s`). Remove any scratch files if running locally; never edit product code solely to appease a broken check.

## Properties Verified

1. **Bounded & non-decreasing corridor motion (`trains.js`, 216 exhaustive length-3 poll/frame sequences):**
   - Plain rule: A live train on tracks never produces `NaN`, leaves `[0, 1]`, or glides backward along its corridor under upstream schedule jitter or negative clock skew.
   - Covers `IN_TRANSIT_TO`, `INCOMING_AT`, `STOPPED_AT`, zero-duration `arrTime === depTime`, negative skew (`-20s`), and segment progression `L01 -> L02 -> L03 -> L05`.
2. **Immediate snap under `reducedMotion` & clean `off` mode (`trains.js`):**
   - Plain rule: Users with `prefers-reduced-motion: reduce` jump directly to newly reported stop pairs without queueing `pending` animations, and switching `Transit Grid` to `off` emits `0` features.
3. **Per-feed inflight coalescing (`worker/index.js`):**
   - Plain rule: Concurrent requests for overlapping feeds (`?feeds=l`, `?feeds=l,ace`, `?routes=L`, `?tripId=...&route=L`) on a cold cache trigger at most one upstream fetch per feed key.
4. **Negative-cache exclusion & stale degraded fallback (`worker/index.js`):**
   - Plain rule: Cold upstream `5xx` outages return HTTP `502` JSON with CORS headers and write zero entries into `caches.default`; expired warm feeds under outage return `200` with `degraded: true` and `Cache-Control: no-store`.

## Scope & Bounds Honest Disclosure

- **Verified:** Real unmodified `trains.js` (loaded inside a deterministic VM DOM/MapLibre stub) and real unmodified `worker/index.js` (with `protobufjs`-encoded real GTFS-RT binary payloads and mocked `fetch` / `caches.default` / clock).
- **Bounds:** Explores length-3 discrete poll/frame sequences (`216` traces, `8` frames per poll) across a 4-station synthetic corridor (`L01`–`L05`), rather than unbounded arbitrary schedules or multi-isolate Cloudflare POP eviction races. Real WebGL canvas rendering and upstream MTA network connectivity are covered separately by `.agents/skills/verify-walshkang/`.

## Interpreting Failures & Next Steps

- A failing `Backward corridor motion` or `NaN coordinate` prints the exact `(corridorT_before -> corridorT_after)` and action kind (`same-skew-back`, `next-seg`, etc.).
- A failing `coalesced` or `caches.default` assertion prints exact upstream fetch/cache write counts.
- After modifying invariants intentionally, run `/maintain-formal-verification-skill` to keep properties and mutant checks aligned with the code.
