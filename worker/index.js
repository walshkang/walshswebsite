import protoRoot from "./lib/nyct-proto.js";

const FeedMessage = protoRoot.transit_realtime.FeedMessage;

const FEEDS = {
  "123456": "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs",
  ace: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-ace",
  bdfm: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-bdfm",
  g: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-g",
  jz: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-jz",
  l: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-l",
  nqrw: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-nqrw",
  si: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct-v2%2Fgtfs-si",
};

const FEED_ALIASES = {
  "7": "123456",
  "7x": "123456",
};

const ROUTE_TO_FEEDS = {
  "1": ["123456"], "2": ["123456"], "3": ["123456"],
  "4": ["123456"], "5": ["123456"], "6": ["123456"], "6X": ["123456"],
  "7": ["123456"], "7X": ["123456"], GS: ["123456"],
  A: ["ace"], C: ["ace"], E: ["ace"], H: ["ace"],
  B: ["bdfm"], D: ["bdfm"], F: ["bdfm"], FX: ["bdfm"], M: ["bdfm"], FS: ["bdfm"],
  G: ["g"],
  J: ["jz"], Z: ["jz"],
  L: ["l"],
  N: ["nqrw"], Q: ["nqrw"], R: ["nqrw"], W: ["nqrw"],
  S: ["123456", "ace", "bdfm"],
  SI: ["si"], SIR: ["si"],
};

const TRUNK_OF = {
  "1": "123", "2": "123", "3": "123",
  "4": "456", "5": "456", "6": "456", "6X": "456",
  "7": "7", "7X": "7",
  A: "ace", C: "ace", E: "ace",
  B: "bdfm", D: "bdfm", F: "bdfm", FX: "bdfm", M: "bdfm",
  G: "g",
  J: "jz", Z: "jz",
  L: "l",
  N: "nqrw", Q: "nqrw", R: "nqrw", W: "nqrw",
  GS: "s", FS: "s", H: "s", S: "s",
  SI: "sir", SIR: "sir",
};

const TERMINALS = {
  L01: "8 Av", L29: "Canarsie–Rockaway Pkwy",
  G22: "Court Sq", G36: "Fulton St", F27: "Church Av",
  A02: "Inwood–207 St", A65: "Ozone Park–Lefferts Blvd", H11: "Far Rockaway–Mott Av",
  F01: "Jamaica–179 St", F14: "2 Av", G05: "Jamaica Center",
  R01: "Astoria–Ditmars Blvd", D43: "Coney Island",
  "701": "Flushing–Main St", "726": "34 St–Hudson Yards",
  "101": "Van Cortlandt–242 St", "142": "South Ferry",
  "401": "Woodlawn", "423": "Borough Hall", "250": "Crown Hts–Utica Av",
  "601": "Pelham Bay Park", "640": "Brooklyn Bridge",
};

const STATUS = ["INCOMING_AT", "STOPPED_AT", "IN_TRANSIT_TO"];
const MEM_TTL_MS = 20_000;
const UPSTREAM_TIMEOUT_MS = 4_500;
const CACHE_CONTROL_OK = "public, max-age=15, s-maxage=20, stale-while-revalidate=30";

const feedMemCache = new Map();
const lastGoodFeed = new Map();
const feedInflight = new Map();

function toNum(v) {
  if (typeof v === "number") return v;
  if (v && typeof v.toNumber === "function") return v.toNumber();
  if (v && typeof v.low === "number") return v.low >>> 0;
  return 0;
}

function normalizeJson(val) {
  if (val === null || val === undefined) return val;
  if (typeof val !== "object") return val;
  if (typeof val.toNumber === "function") return val.toNumber();
  if (Array.isArray(val)) return val.map(normalizeJson);
  const out = {};
  for (const [k, v] of Object.entries(val)) {
    const cleanKey = k.startsWith(".") ? k.slice(1) : k;
    out[cleanKey] = normalizeJson(v);
  }
  return out;
}

function corsHeaders(extra = {}) {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,HEAD,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Accept",
    ...extra,
  };
}

function jsonResponse(body, status = 200, cacheHeader = CACHE_CONTROL_OK, extraHeaders = {}) {
  const text = typeof body === "string" ? body : JSON.stringify(body);
  return new Response(text, {
    status,
    headers: corsHeaders({
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheHeader,
      ...extraHeaders,
    }),
  });
}

function decodeFeedMessage(buf) {
  const msg = FeedMessage.decode(buf);
  if (!msg || !msg.header || !Array.isArray(msg.entity)) {
    throw new Error("Invalid GTFS-RT FeedMessage payload");
  }
  return msg;
}

function extractFeedTrips(msg, nowSec) {
  const trips = new Map();
  const vehicles = new Map();

  for (const entity of msg.entity) {
    if (entity.tripUpdate?.trip?.tripId) {
      const tu = entity.tripUpdate;
      const trip = tu.trip;
      const routeId = trip.routeId || "";
      if (!TRUNK_OF[routeId]) continue;

      const nyct = trip[".nyctTripDescriptor"] || null;
      if (nyct && nyct.isAssigned === false) continue;

      const stops = [];
      for (const stu of tu.stopTimeUpdate || []) {
        if (!stu.stopId) continue;
        const arr = toNum(stu.arrival?.time);
        const dep = toNum(stu.departure?.time);
        if (!arr && !dep) continue;
        const nstu = stu[".nyctStopTimeUpdate"] || null;
        stops.push({
          seq: stu.stopSequence || 0,
          stopId: stu.stopId,
          arr: arr || dep,
          dep: dep || arr,
          track: nstu?.actualTrack || nstu?.scheduledTrack || null,
        });
      }
      if (!stops.length) continue;

      trips.set(trip.tripId, {
        tripId: trip.tripId,
        routeId,
        nyct,
        stops,
      });
    } else if (entity.vehicle?.trip?.tripId) {
      const vp = entity.vehicle;
      const trip = vp.trip;
      const routeId = trip.routeId || "";
      if (!TRUNK_OF[routeId]) continue;

      vehicles.set(trip.tripId, {
        stopId: vp.stopId || "",
        seq: vp.currentStopSequence || 0,
        status: typeof vp.currentStatus === "number" ? vp.currentStatus : 2,
        timestamp: toNum(vp.timestamp),
      });
    }
  }

  const out = [];
  for (const [tripId, t] of trips) {
    const v = vehicles.get(tripId);
    const stops = t.stops;
    const firstTime = stops[0].dep || stops[0].arr;

    if (!v && firstTime > nowSec + 120) continue;
    if (v && v.seq <= 1 && firstTime > nowSec + 90) continue;

    let idx = -1;
    if (v?.stopId) idx = stops.findIndex((s) => s.stopId === v.stopId);
    if (idx === -1 && v?.seq) idx = stops.findIndex((s) => s.seq === v.seq);
    if (idx === -1) idx = stops.findIndex((s) => (s.arr || s.dep) >= nowSec - 15);
    if (idx === -1) continue;

    const toStop = stops[idx];
    const fromStop = idx > 0 ? stops[idx - 1] : stops[idx];
    const depTime = fromStop.dep || fromStop.arr;
    const arrTime = toStop.arr || toStop.dep;

    const nyctDir = t.nyct?.direction;
    const direction =
      nyctDir === 1 ? "N"
      : nyctDir === 3 ? "S"
      : toStop.stopId.endsWith("N") ? "N"
      : "S";

    const currentStatus = STATUS[v?.status ?? 2] || "IN_TRANSIT_TO";
    const lastStopId = stops[stops.length - 1]?.stopId || null;
    const lastBase = (lastStopId || "").replace(/[NS]$/, "");
    const headsign = TERMINALS[lastBase] || (direction === "N" ? "Uptown / Bronx" : "Downtown / Brooklyn");
    const line = t.routeId.replace(/X$/, "");
    const nextStops = stops.slice(idx, idx + 3).map((s) => ({
      stopId: s.stopId,
      time: s.arr || s.dep,
    }));

    out.push({
      id: `${t.routeId}-${tripId}`,
      tripId,
      routeId: t.routeId,
      line,
      trunk: TRUNK_OF[t.routeId],
      direction,
      headsign,
      lastStopId,
      trainId: t.nyct?.trainId || null,
      track: toStop.track,
      fromStopId: fromStop.stopId,
      toStopId: toStop.stopId,
      depTime,
      arrTime,
      currentStatus,
      stopId: fromStop.stopId,
      nextStopId: toStop.stopId,
      status: currentStatus,
      _nextStops: nextStops,
    });
  }
  return out;
}

function materializeTrains(records, nowSec, routeFilter) {
  const out = [];
  for (const r of records) {
    if (routeFilter && !routeFilter.has(r.routeId)) continue;
    const { _nextStops, ...pub } = r;
    out.push({
      ...pub,
      etaSec: Math.max(0, r.arrTime - nowSec),
      upcoming: _nextStops.map((s) => ({
        stopId: s.stopId,
        etaMin: Math.max(0, Math.round((s.time - nowSec) / 60)),
      })),
    });
  }
  return out;
}

async function getFeedEntry(feedKey, origin, ctx) {
  const nowMs = Date.now();
  const memHit = feedMemCache.get(feedKey);
  if (memHit && nowMs <= memHit.expiresAt) {
    return { ...memHit, stale: false };
  }
  if (memHit) feedMemCache.delete(feedKey);

  let pending = feedInflight.get(feedKey);
  if (!pending) {
    pending = (async () => {
      const cache = typeof caches !== "undefined" ? caches.default : null;
      const cacheReq = new Request(`${origin}/api/trains?_feed=${encodeURIComponent(feedKey)}`);

      if (cache) {
        try {
          const edgeHit = await cache.match(cacheReq);
          if (edgeHit) {
            const buf = new Uint8Array(await edgeHit.arrayBuffer());
            const msg = decodeFeedMessage(buf);
            const nowSec = Math.floor(Date.now() / 1000);
            const entry = {
              expiresAt: Date.now() + MEM_TTL_MS,
              msg,
              records: extractFeedTrips(msg, nowSec),
            };
            feedMemCache.set(feedKey, entry);
            lastGoodFeed.set(feedKey, entry);
            return entry;
          }
        } catch {}
      }

      const res = await fetch(FEEDS[feedKey], { signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS) });
      if (!res.ok) throw new Error(`Upstream MTA feed ${feedKey} HTTP ${res.status}`);
      const ab = await res.arrayBuffer();
      const buf = new Uint8Array(ab);
      const msg = decodeFeedMessage(buf);
      const nowSec = Math.floor(Date.now() / 1000);
      const entry = {
        expiresAt: Date.now() + MEM_TTL_MS,
        msg,
        records: extractFeedTrips(msg, nowSec),
      };
      feedMemCache.set(feedKey, entry);
      lastGoodFeed.set(feedKey, entry);

      if (cache && ctx?.waitUntil) {
        const edgeRes = new Response(ab, {
          headers: {
            "Content-Type": "application/octet-stream",
            "Cache-Control": "public, max-age=20, s-maxage=20",
          },
        });
        ctx.waitUntil(cache.put(cacheReq, edgeRes));
      }
      return entry;
    })().finally(() => feedInflight.delete(feedKey));

    feedInflight.set(feedKey, pending);
  }

  try {
    const entry = await pending;
    return { ...entry, stale: false };
  } catch (err) {
    const staleEntry = lastGoodFeed.get(feedKey);
    if (staleEntry) return { ...staleEntry, stale: true };
    throw err;
  }
}

function resolveFeedKeys(url) {
  if (url.searchParams.has("routes")) {
    const rawRoutes = url.searchParams.get("routes") || "";
    const routes = rawRoutes
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter((r) => ROUTE_TO_FEEDS[r]);
    const routeSet = new Set(routes);
    if (routeSet.has("6")) routeSet.add("6X");
    if (routeSet.has("7")) routeSet.add("7X");
    if (routeSet.has("F")) routeSet.add("FX");
    if (routeSet.has("S")) {
      routeSet.add("GS");
      routeSet.add("FS");
      routeSet.add("H");
    }
    const feedKeys = [...new Set([...routeSet].flatMap((r) => ROUTE_TO_FEEDS[r] || []))].sort();
    return { feedKeys, routeFilter: routeSet };
  }

  const rawParam = url.searchParams.get("feeds");
  const rawFeeds = (rawParam === null ? "l,ace,nqrw" : rawParam).toLowerCase();
  const feedKeys =
    rawFeeds === "all"
      ? Object.keys(FEEDS).sort()
      : [
          ...new Set(
            rawFeeds
              .split(",")
              .map((s) => FEED_ALIASES[s.trim()] || s.trim())
              .filter((k) => FEEDS[k])
          ),
        ].sort();
  return { feedKeys, routeFilter: null };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/resume") {
      const target = url.pathname === "/" ? "/index.html" : "/resume.html";
      return env.ASSETS
        ? env.ASSETS.fetch(new Request(new URL(target, url.origin), request))
        : new Response("Not found", { status: 404 });
    }
    if (url.pathname !== "/api/trains") {
      return env.ASSETS ? env.ASSETS.fetch(request) : new Response("Not found", { status: 404 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return jsonResponse({ error: "Method not allowed" }, 405, "no-store", { Allow: "GET, HEAD, OPTIONS" });
    }

    try {
      const tripId = url.searchParams.get("tripId");
      if (tripId !== null) {
        if (!tripId.trim()) {
          return jsonResponse({ error: "Non-empty tripId required" }, 400, "no-store");
        }
        const routeKey = (url.searchParams.get("route") || "").trim().toUpperCase();
        const candidateFeeds = ROUTE_TO_FEEDS[routeKey];
        if (!candidateFeeds) {
          return jsonResponse({ error: "Valid route query parameter required" }, 400, "no-store");
        }

        const settled = await Promise.allSettled(
          candidateFeeds.map((k) => getFeedEntry(k, url.origin, ctx).then((entry) => ({ k, entry })))
        );
        const fulfilled = settled.filter((r) => r.status === "fulfilled").map((r) => r.value);
        if (!fulfilled.length) {
          return jsonResponse(
            { error: "Upstream MTA feed unavailable", feeds: candidateFeeds },
            502,
            "no-store"
          );
        }

        let matched = null;
        for (const item of fulfilled) {
          const entities = item.entry.msg.entity
            .filter((e) => e.tripUpdate?.trip?.tripId === tripId || e.vehicle?.trip?.tripId === tripId)
            .map(normalizeJson);
          if (entities.length || !matched) {
            matched = {
              feed: item.k,
              stale: item.entry.stale,
              header: normalizeJson(item.entry.msg.header),
              entities,
            };
            if (entities.length) break;
          }
        }

        return jsonResponse(
          {
            updatedAt: Math.floor(Date.now() / 1000),
            feed: matched.feed,
            degraded: matched.stale || undefined,
            header: matched.header,
            tripId,
            route: routeKey,
            entities: matched.entities,
          },
          200,
          matched.stale ? "no-store" : "public, max-age=10, s-maxage=15"
        );
      }

      const { feedKeys, routeFilter } = resolveFeedKeys(url);
      if (!feedKeys.length) {
        return jsonResponse({ error: "No valid feeds or routes requested" }, 400, "no-store");
      }

      const nowSec = Math.floor(Date.now() / 1000);
      const settled = await Promise.allSettled(
        feedKeys.map((k) => getFeedEntry(k, url.origin, ctx).then((entry) => ({ k, entry })))
      );

      const trains = [];
      const failedFeeds = [];
      let anyStale = false;
      let freshCount = 0;

      settled.forEach((res, i) => {
        const k = feedKeys[i];
        if (res.status === "fulfilled") {
          freshCount++;
          if (res.value.entry.stale) anyStale = true;
          trains.push(...materializeTrains(res.value.entry.records, nowSec, routeFilter));
        } else {
          failedFeeds.push(k);
        }
      });

      if (freshCount === 0) {
        return jsonResponse(
          { error: "Upstream MTA feeds unavailable", feeds: feedKeys, failedFeeds },
          502,
          "no-store"
        );
      }

      const degraded = failedFeeds.length > 0 || anyStale;
      return jsonResponse(
        {
          updatedAt: nowSec,
          feeds: feedKeys,
          routes: routeFilter ? [...routeFilter].sort() : null,
          degraded: degraded || undefined,
          failedFeeds: failedFeeds.length ? failedFeeds : undefined,
          count: trains.length,
          trains,
        },
        200,
        degraded ? "no-store" : CACHE_CONTROL_OK
      );
    } catch (err) {
      return jsonResponse({ error: err?.message || "Unexpected proxy error" }, 502, "no-store");
    }
  },
};
