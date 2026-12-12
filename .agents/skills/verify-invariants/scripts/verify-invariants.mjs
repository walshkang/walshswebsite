#!/usr/bin/env node
/**
 * Executable property-based & state-space invariant verifier for real
 * `trains.js` motion/reconciliation state transitions and `worker/index.js`
 * per-feed cache coalescing + outage isolation.
 *
 * Usage: node .agents/skills/verify-invariants/scripts/verify-invariants.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { pathToFileURL } from "node:url";

const ROOT = process.cwd();

function buildFakeTrainsEnv({ reducedMotionFlag = false } = {}) {
  const trainSource = { data: { type: "FeatureCollection", features: [] }, setData(fc) { this.data = fc; } };
  const sources = new Map();
  const layers = new Map();
  const handlers = {};
  let nowMs = 1_700_000_000_000;
  let rafQueue = [];

  const mockMap = {
    getSource(id) {
      return sources.get(id) || null;
    },
    getLayer(id) {
      return layers.get(id) || null;
    },
    addSource(id, def) {
      if (id === "trains") sources.set(id, trainSource);
      else sources.set(id, { id, data: def?.data, setData() {} });
    },
    addLayer(def) {
      if (def?.id) layers.set(def.id, def);
    },
    setLayoutProperty() {},
    setFilter() {},
    setFeatureState() {},
    getCanvas() { return { style: { cursor: "" } }; },
    queryRenderedFeatures() { return []; },
    on(ev, fn) { handlers[ev] = fn; },
    off() {},
    isStyleLoaded() { return true; },
    getStyle() { return { layers: [{ id: "label_other" }] }; },
  };

  let mode = "featured";
  const active = new Set(["L", "ACE", "NQRW"]);

  const segmentsData = {
    stops: {
      L01: { name: "8 Av", lat: 40.739777, lon: -74.002578, trunks: "L" },
      L02: { name: "6 Av", lat: 40.737335, lon: -73.996786, trunks: "L" },
      L03: { name: "Union Sq", lat: 40.734789, lon: -73.99073, trunks: "L" },
      L05: { name: "3 Av", lat: 40.732849, lon: -73.986122, trunks: "L" },
    },
    segments: {},
  };
  const stopsData = {
    L01: { name: "8 Av", lat: 40.739777, lon: -74.002578, trunks: ["L"] },
    L02: { name: "6 Av", lat: 40.737335, lon: -73.996786, trunks: ["L"] },
    L03: { name: "Union Sq", lat: 40.734789, lon: -73.99073, trunks: ["L"] },
    L05: { name: "3 Av", lat: 40.732849, lon: -73.986122, trunks: ["L"] },
  };
  const tracksData = {
    type: "FeatureCollection",
    features: [{
      type: "Feature",
      properties: { routeId: "L", trunk: "L", color: "#71767C" },
      geometry: { type: "LineString", coordinates: [[-74.002578, 40.739777], [-73.996786, 40.737335], [-73.99073, 40.734789], [-73.986122, 40.732849]] },
    }],
  };

  const sandbox = {
    window: null,
    document: {
      visibilityState: "visible",
      hidden: false,
      getElementById() { return null; },
      querySelector() {
        return {
          classList: { contains() { return false; }, add() {}, remove() {} },
          setAttribute() {},
          addEventListener() {},
          getBoundingClientRect() { return { width: 100, height: 30 }; },
          textContent: "",
          innerHTML: "",
        };
      },
    },
    location: { protocol: "https:" },
    performance: { now: () => nowMs },
    Date: class extends Date {
      constructor(...args) { return args.length ? new Date(...args) : new Date(nowMs); }
      static now() { return nowMs; }
    },
    requestAnimationFrame(cb) {
      rafQueue.push(cb);
      return rafQueue.length;
    },
    cancelAnimationFrame() {},
    setTimeout() { return 1; },
    clearTimeout() {},
    setInterval() { return 1; },
    clearInterval() {},
    AbortController,
    fetch: async (url) => {
      if (String(url).includes("mta-tracks.geojson")) return { ok: true, status: 200, json: async () => tracksData };
      if (String(url).includes("mta-segments.json")) return { ok: true, status: 200, json: async () => segmentsData };
      if (String(url).includes("subway-stops.json")) return { ok: true, status: 200, json: async () => stopsData };
      return {
        ok: true,
        status: 200,
        json: async () => sandbox.__nextPollPayload,
      };
    },
    URL,
    URLSearchParams,
    encodeURIComponent,
    decodeURIComponent,
    console,
    Math, Number, String, Boolean, Array, Object, Set, Map, JSON, Error, TypeError, ReferenceError,
    __nextPollPayload: null,
  };
  sandbox.window = sandbox;

  const trainsCode = fs.readFileSync(path.join(ROOT, "trains.js"), "utf8");
  vm.runInNewContext(trainsCode, sandbox, { filename: "trains.js" });

  let rm = reducedMotionFlag;
  const TRUNKS = [
    { id: "L", label: "L", color: "#71767C", fg: "#fff", feed: "l" },
    { id: "ACE", label: "ACE", color: "#0039A6", fg: "#fff", feed: "ace" },
    { id: "NQRW", label: "NQRW", color: "#FCCC0A", fg: "#18181B", feed: "nqrw" },
  ];
  const LINE_TRUNK = { L: TRUNKS[0], A: TRUNKS[1], N: TRUNKS[2] };

  const ctrl = sandbox.createTrainController({
    TRUNKS,
    LINE_TRUNK,
    getActiveTrunks: () => active,
    getTransitMode: () => mode,
    isPlain: () => false,
    isMobile: () => false,
    reducedMotion: () => rm,
    endpointBase: "/api/trains",
    onStatusChange() {},
    onBeforeOpenCard() {},
    onHideHover() {},
  });

  return {
    ctrl,
    mockMap,
    trainSource,
    setMode(m) { mode = m; ctrl.applyFilters(); },
    setReducedMotion(v) { rm = v; },
    async runPoll(trains) {
      sandbox.__nextPollPayload = { updatedAt: Math.floor(nowMs / 1000), trains };
      await ctrl.poll();
    },
    tickFrames(dtList) {
      for (const dt of dtList) {
        nowMs += Math.round(dt * 1000);
        const cbs = rafQueue.splice(0, rafQueue.length);
        for (const cb of cbs) cb(nowMs);
        if (!rafQueue.length) {
          // Ensure raf runs at exact dt >= FRAME_INTERVAL_MS even without schedule loop drift
        }
      }
    },
    stepClock(deltaSec) { nowMs += deltaSec * 1000; },
    getNowSec() { return nowMs / 1000; },
    projectT(fromStopId, toStopId, lngLat) {
      const a = stopsData[fromStopId];
      const b = stopsData[toStopId];
      const dx = b.lon - a.lon;
      const dy = b.lat - a.lat;
      const denom = dx * dx + dy * dy;
      if (!denom) return 0;
      return ((lngLat[0] - a.lon) * dx + (lngLat[1] - a.lat) * dy) / denom;
    },
  };
}

async function verifyTrainsInvariants() {
  const segStops = ["L01", "L02", "L03", "L05"];
  const statuses = ["IN_TRANSIT_TO", "INCOMING_AT", "STOPPED_AT"];
  let tracesChecked = 0;

  // Explore all length-3 action sequences over segment progressions, status switches, clock skew, and motion frames
  const actions = [
    { kind: "same-advance", status: "IN_TRANSIT_TO", skewSec: 6 },
    { kind: "same-skew-back", status: "IN_TRANSIT_TO", skewSec: -20 },
    { kind: "same-equal-times", status: "IN_TRANSIT_TO", skewSec: 0 },
    { kind: "same-incoming", status: "INCOMING_AT", skewSec: 3 },
    { kind: "same-stopped", status: "STOPPED_AT", skewSec: 5 },
    { kind: "next-seg", status: "IN_TRANSIT_TO", skewSec: 8 },
  ];

  for (const a1 of actions) {
    for (const a2 of actions) {
      for (const a3 of actions) {
        const env = buildFakeTrainsEnv({ reducedMotionFlag: false });
        await env.ctrl.init(env.mockMap);

        let segIdx = 0;
        let dep = Math.floor(env.getNowSec()) - 10;
        let arr = dep + 40;
        let prevCorridorT = -1;

        for (const step of [a1, a2, a3]) {
          env.stepClock(4);
          if (step.kind === "next-seg" && segIdx + 2 < segStops.length) {
            segIdx += 1;
            dep = Math.floor(env.getNowSec()) - 2;
            arr = dep + 45;
          } else if (step.kind === "same-equal-times") {
            dep = Math.floor(env.getNowSec());
            arr = dep;
          } else {
            dep -= step.skewSec;
            arr -= step.skewSec;
          }

          const fromStopId = segStops[segIdx];
          const toStopId = segStops[segIdx + 1];
          const curSegKey = `${fromStopId}->${toStopId}`;

          await env.runPoll([{
            tripId: "T1",
            routeId: "L",
            direction: "S",
            fromStopId,
            toStopId,
            depTime: dep,
            arrTime: arr,
            currentStatus: step.status,
            upcoming: [],
          }]);

          for (let f = 0; f < 8; f++) {
            env.tickFrames([0.05]);
            const feat = env.trainSource.data.features.find((x) => x.properties.tripId === "T1");
            assert(feat, `Live feature T1 vanished unexpectedly: features=${JSON.stringify(env.trainSource.data.features.map(x => x.properties?.tripId))}`);
            const corridorT = env.projectT("L01", "L05", feat.geometry.coordinates);

            assert(!Number.isNaN(corridorT), `NaN coordinate generated at step ${step.kind}`);
            assert(corridorT >= -1e-6 && corridorT <= 1 + 1e-6, `Out-of-bounds corridor progress ${corridorT} on ${curSegKey}`);

            if (prevCorridorT >= 0) {
              assert(
                corridorT >= prevCorridorT - 0.01,
                `Backward corridor motion on ${curSegKey}: ${prevCorridorT.toFixed(4)} -> ${corridorT.toFixed(4)} during action=${step.kind}`
              );
            }
            prevCorridorT = corridorT;
          }
        }

        // Verify off-mode filter invariant emits 0 features
        env.setMode("off");
        assert.equal(env.trainSource.data.features.length, 0, "Mode off must clear features");
        tracesChecked++;
      }
    }
  }

  // Explicitly test reduced-motion snap & no pending animation stall across segment transitions
  const rmEnv = buildFakeTrainsEnv({ reducedMotionFlag: true });
  await rmEnv.ctrl.init(rmEnv.mockMap);
  const t0 = Math.floor(rmEnv.getNowSec());
  await rmEnv.runPoll([{
    tripId: "T_RM",
    routeId: "L",
    direction: "S",
    fromStopId: "L01",
    toStopId: "L02",
    depTime: t0 - 10,
    arrTime: t0 + 30,
    currentStatus: "IN_TRANSIT_TO",
    upcoming: [],
  }]);
  await rmEnv.runPoll([{
    tripId: "T_RM",
    routeId: "L",
    direction: "S",
    fromStopId: "L02",
    toStopId: "L03",
    depTime: t0 - 20,
    arrTime: t0 + 20,
    currentStatus: "IN_TRANSIT_TO",
    upcoming: [],
  }]);
  const rmFeat = rmEnv.trainSource.data.features.find((x) => x.properties.tripId === "T_RM");
  assert(rmFeat && rmFeat.properties.toStopId === "L03", "reducedMotion must snap directly to L02->L03 without pending queue stall");

  return { tracesChecked, reducedMotionSnapped: true };
}

async function verifyWorkerInvariants() {
  const pbMod = await import("protobufjs");
  const pb = pbMod.default || pbMod;
  const protoRoot = await pb.load([
    path.join(ROOT, "proto/gtfs-realtime.proto"),
    path.join(ROOT, "proto/nyct-subway.proto"),
  ]);
  const FeedMessage = protoRoot.lookupType("transit_realtime.FeedMessage");

  let mockNowMs = 1_750_000_000_000;
  const origDateNow = Date.now;
  Date.now = () => mockNowMs;

  function makeProtoBytes(tripId = "T_L1") {
    const nowSec = Math.floor(mockNowMs / 1000);
    return FeedMessage.encode(
      FeedMessage.create({
        header: { gtfsRealtimeVersion: "2.0", timestamp: nowSec },
        entity: [{
          id: `ent_${tripId}`,
          tripUpdate: {
            trip: {
              tripId,
              routeId: "L",
              ".nyctTripDescriptor": { trainId: "1L 0800 8AV/MYR", direction: 1, isAssigned: true },
            },
            stopTimeUpdate: [
              { stopId: "L01N", departure: { time: nowSec - 10 } },
              { stopId: "L02N", arrival: { time: nowSec + 50 } },
            ],
          },
        }],
      })
    ).finish();
  }

  const cacheStore = new Map();
  let cachePutCount = 0;
  globalThis.caches = {
    default: {
      async match(req) { return cacheStore.get(req.url) || null; },
      async put(req, res) {
        cachePutCount++;
        const ab = await res.arrayBuffer();
        cacheStore.set(req.url, new Response(ab, { headers: res.headers }));
      },
    },
  };

  let upstreamCalls = { l: 0, ace: 0, nqrw: 0 };
  let failMode = false;
  let releaseGate = null;

  globalThis.fetch = async (url) => {
    const u = String(url);
    const feed = u.endsWith("gtfs-l") ? "l" : u.endsWith("gtfs-ace") ? "ace" : "nqrw";
    upstreamCalls[feed]++;
    if (releaseGate) await releaseGate;
    if (failMode) return new Response("MTA outage", { status: 503 });
    const bytes = makeProtoBytes(feed === "l" ? "T_L1" : `T_${feed}`);
    return new Response(bytes, { status: 200, headers: { "Content-Type": "application/x-protobuf" } });
  };

  try {
    const workerUrl = `${pathToFileURL(path.join(ROOT, "worker/index.js")).href}?v=${Date.now()}`;
    const { default: worker } = await import(workerUrl);
    const waitPromises = [];
    const ctx = { waitUntil(p) { waitPromises.push(p); } };

    // 1. Negative-cache exclusion: cold upstream 503 must return 502 and write 0 entries to caches.default
    failMode = true;
    const coldFailRes = await worker.fetch(new Request("https://walshkang.com/api/trains?feeds=l"), {}, ctx);
    assert.equal(coldFailRes.status, 502, "Cold upstream outage must return 502, not 200 empty");
    assert.equal(coldFailRes.headers.get("Access-Control-Allow-Origin"), "*", "502 response must carry CORS header");
    await Promise.all(waitPromises.splice(0));
    assert.equal(cachePutCount, 0, "502 upstream failure must never write into caches.default");

    // 2. Concurrent request coalescing across overlapping feeds & inspect params on cold cache
    failMode = false;
    let resolveGate;
    releaseGate = new Promise((r) => { resolveGate = r; });

    const reqs = [
      worker.fetch(new Request("https://walshkang.com/api/trains?feeds=l"), {}, ctx),
      worker.fetch(new Request("https://walshkang.com/api/trains?feeds=l,ace"), {}, ctx),
      worker.fetch(new Request("https://walshkang.com/api/trains?routes=L"), {}, ctx),
      worker.fetch(new Request("https://walshkang.com/api/trains?tripId=T_L1&route=L"), {}, ctx),
    ];
    await new Promise((r) => setTimeout(r, 15));
    resolveGate();
    releaseGate = null;

    const responses = await Promise.all(reqs);
    await Promise.all(waitPromises.splice(0));

    for (const r of responses) assert.equal(r.status, 200, `Concurrent caller received status ${r.status}`);
    // 1 call happened during step 1 (503), so warm coalescing must invoke upstream `l` exactly +1 time (total 2), NEVER 5
    assert.equal(upstreamCalls.l, 2, `Expected exactly 1 coalesced fetch for 'l' after 503 (total 2), got ${upstreamCalls.l}`);
    assert.equal(upstreamCalls.ace, 1, `Expected 1 fetch for 'ace', got ${upstreamCalls.ace}`);
    const coalescedWarmCallsL = upstreamCalls.l;

    const inspBody = await responses[3].json();
    assert(inspBody.entities?.length === 1 && inspBody.entities[0].tripUpdate?.trip?.nyctTripDescriptor, "Inspect must decode nyctTripDescriptor");

    // 3. Stale lastGoodFeed fallback after memTTL (>20s) + caches miss + upstream 503
    mockNowMs += 25_000;
    cacheStore.clear();
    failMode = true;
    const staleRes = await worker.fetch(new Request("https://walshkang.com/api/trains?feeds=l"), {}, ctx);
    assert.equal(staleRes.status, 200, "Expired cache with valid lastGoodFeed should serve 200 degraded");
    assert.equal(staleRes.headers.get("Cache-Control"), "no-store", "Degraded fallback must set Cache-Control: no-store");
    const staleJson = await staleRes.json();
    assert.equal(staleJson.degraded, true, "Expected degraded: true flag on stale fallback");
    assert(staleJson.trains.length >= 1, "Stale fallback must serve last known trains, not empty array");

    return {
      coldFailStatus: coldFailRes.status,
      coalescedWarmCallsL,
      totalCallsLAfterStale: upstreamCalls.l,
      staleDegradedCount: staleJson.trains.length,
    };
  } finally {
    Date.now = origDateNow;
  }
}

async function main() {
  const trainsResult = await verifyTrainsInvariants();
  const workerResult = await verifyWorkerInvariants();
  console.log(JSON.stringify({ ok: true, trainsResult, workerResult }, null, 2));
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: err?.stack || err?.message || String(err) }, null, 2));
  process.exit(1);
});
