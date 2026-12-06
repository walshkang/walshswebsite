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

const ROUTE_TO_FEED = {
  "1": "123456", "2": "123456", "3": "123456",
  "4": "123456", "5": "123456", "6": "123456", "6X": "123456",
  "7": "123456", "7X": "123456", GS: "123456",
  A: "ace", C: "ace", E: "ace", H: "ace",
  B: "bdfm", D: "bdfm", F: "bdfm", FX: "bdfm", M: "bdfm", FS: "bdfm",
  G: "g",
  J: "jz", Z: "jz",
  L: "l",
  N: "nqrw", Q: "nqrw", R: "nqrw", W: "nqrw",
  SI: "si", SIR: "si",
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
  G22: "Court Sq", G36: "Church Av",
  A02: "Inwood–207 St", A65: "Ozone Park", H11: "Far Rockaway",
  F14: "Jamaica–179 St", G05: "Jamaica Center",
  R01: "Astoria–Ditmars Blvd", D43: "Coney Island",
  "701": "Flushing–Main St", "726": "34 St–Hudson Yards",
  "101": "Van Cortlandt–242 St", "142": "South Ferry",
  "401": "Woodlawn", "423": "Utica Av",
  "601": "Pelham Bay Park", "640": "Brooklyn Bridge",
};

const STATUS = ["INCOMING_AT", "STOPPED_AT", "IN_TRANSIT_TO"];
const MEM_TTL_MS = 20_000;
const MAX_MEM_ENTRIES = 64;
const memCache = new Map();
const inflight = new Map();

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

function getMem(key) {
  const hit = memCache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    memCache.delete(key);
    return null;
  }
  return hit.body;
}

function setMem(key, body) {
  if (memCache.size >= MAX_MEM_ENTRIES) {
    const oldest = memCache.keys().next().value;
    if (oldest !== undefined) memCache.delete(oldest);
  }
  memCache.set(key, { expiresAt: Date.now() + MEM_TTL_MS, body });
}

function decodeFeedTrains(buf, nowSec, routeFilter) {
  const msg = FeedMessage.decode(buf);
  const trips = new Map();
  const vehicles = new Map();

  for (const entity of msg.entity || []) {
    if (entity.tripUpdate?.trip?.tripId) {
      const tu = entity.tripUpdate;
      const trip = tu.trip;
      const routeId = trip.routeId || "";
      if (!TRUNK_OF[routeId]) continue;
      if (routeFilter && !routeFilter.has(routeId)) continue;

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
      if (routeFilter && !routeFilter.has(routeId)) continue;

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

    // Skip unstarted future trips lingering at origin terminals
    if (!v && firstTime > nowSec + 120) continue;
    if (v && v.seq <= 1 && firstTime > nowSec + 90) continue;

    let idx = -1;
    if (v?.stopId) {
      idx = stops.findIndex((s) => s.stopId === v.stopId);
    }
    if (idx === -1 && v?.seq) {
      idx = stops.findIndex((s) => s.seq === v.seq);
    }
    if (idx === -1) {
      idx = stops.findIndex((s) => (s.arr || s.dep) >= nowSec - 15);
    }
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
    const upcoming = stops
      .slice(idx, idx + 3)
      .map((s) => ({
        stopId: s.stopId,
        etaMin: Math.max(0, Math.round(((s.arr || s.dep) - nowSec) / 60)),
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
      // Backward-compatible fields for v1 client
      stopId: fromStop.stopId,
      nextStopId: toStop.stopId,
      status: currentStatus,
      etaSec: Math.max(0, arrTime - nowSec),
      upcoming,
    });
  }
  return out;
}

function resolveFeedKeys(url) {
  const rawRoutes = url.searchParams.get("routes");
  if (rawRoutes) {
    const routes = rawRoutes
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter((r) => ROUTE_TO_FEED[r]);
    const routeSet = new Set(routes);
    // Automatically allow express variants when base route is requested
    if (routeSet.has("6")) routeSet.add("6X");
    if (routeSet.has("7")) routeSet.add("7X");
    if (routeSet.has("F")) routeSet.add("FX");
    const feedKeys = [...new Set([...routeSet].map((r) => ROUTE_TO_FEED[r]).filter(Boolean))].sort();
    return { feedKeys, routeFilter: routeSet };
  }

  const rawFeeds = (url.searchParams.get("feeds") || "l,ace,nqrw").toLowerCase();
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

async function fetchInspectEntity(tripId, routeParam) {
  const routeKey = (routeParam || "").trim().toUpperCase();
  const feedKey = ROUTE_TO_FEED[routeKey] || "123456";
  const res = await fetch(FEEDS[feedKey]);
  if (!res.ok) throw new Error(`Upstream MTA feed ${feedKey} HTTP ${res.status}`);
  const msg = FeedMessage.decode(new Uint8Array(await res.arrayBuffer()));
  const entities = (msg.entity || [])
    .filter((e) => e.tripUpdate?.trip?.tripId === tripId || e.vehicle?.trip?.tripId === tripId)
    .map(normalizeJson);
  return JSON.stringify({
    updatedAt: Math.floor(Date.now() / 1000),
    feed: feedKey,
    header: normalizeJson(msg.header),
    tripId,
    route: routeKey || null,
    entities,
  });
}

async function fetchFeedTrains(feedKeys, routeFilter) {
  const nowSec = Math.floor(Date.now() / 1000);
  const results = await Promise.allSettled(
    feedKeys.map((k) =>
      fetch(FEEDS[k]).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`HTTP ${r.status}`))))
    )
  );
  const trains = results.flatMap((r) =>
    r.status === "fulfilled" ? decodeFeedTrains(new Uint8Array(r.value), nowSec, routeFilter) : []
  );
  return JSON.stringify({
    updatedAt: nowSec,
    feeds: feedKeys,
    routes: routeFilter ? [...routeFilter].sort() : null,
    count: trains.length,
    trains,
  });
}

function jsonResponse(body, cacheHeader = "public, max-age=15, s-maxage=20, stale-while-revalidate=30") {
  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheHeader,
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/trains")) {
      return env.ASSETS ? env.ASSETS.fetch(request) : new Response("Not found", { status: 404 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET,OPTIONS",
        },
      });
    }

    const tripId = url.searchParams.get("tripId");
    if (tripId) {
      const routeParam = url.searchParams.get("route") || "";
      const cacheKey = `inspect:${routeParam.toUpperCase()}:${tripId}`;
      const memHit = getMem(cacheKey);
      if (memHit) return jsonResponse(memHit, "public, max-age=10, s-maxage=15");

      let p = inflight.get(cacheKey);
      if (!p) {
        p = fetchInspectEntity(tripId, routeParam).finally(() => inflight.delete(cacheKey));
        inflight.set(cacheKey, p);
      }
      const body = await p;
      setMem(cacheKey, body);
      return jsonResponse(body, "public, max-age=10, s-maxage=15");
    }

    const { feedKeys, routeFilter } = resolveFeedKeys(url);
    const cacheKey = `trains:${feedKeys.join(",")}:${routeFilter ? [...routeFilter].sort().join(",") : "all"}`;
    const memHit = getMem(cacheKey);
    if (memHit) return jsonResponse(memHit);

    const cache = typeof caches !== "undefined" ? caches.default : null;
    const cacheReq = new Request(`${url.origin}/api/trains?_k=${encodeURIComponent(cacheKey)}`);
    if (cache) {
      const edgeHit = await cache.match(cacheReq);
      if (edgeHit) {
        const body = await edgeHit.text();
        setMem(cacheKey, body);
        return jsonResponse(body);
      }
    }

    let p = inflight.get(cacheKey);
    if (!p) {
      p = fetchFeedTrains(feedKeys, routeFilter).finally(() => inflight.delete(cacheKey));
      inflight.set(cacheKey, p);
    }
    const body = await p;
    setMem(cacheKey, body);
    const res = jsonResponse(body);
    if (cache && ctx?.waitUntil) {
      ctx.waitUntil(cache.put(cacheReq, res.clone()));
    }
    return res;
  },
};
