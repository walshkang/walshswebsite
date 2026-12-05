const FEEDS = {
  "123456": "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs",
  ace: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-ace",
  bdfm: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-bdfm",
  g: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-g",
  jz: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-jz",
  l: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-l",
  nqrw: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-nqrw",
  "7": "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-7",
  si: "https://api-endpoint.mta.info/Dataservice/mtagtfsfeeds/nyct%2Fgtfs-si",
};
const TRUNK_OF = {
  "1": "123", "2": "123", "3": "123", "4": "456", "5": "456", "6": "456", "6X": "456", "7": "7", "7X": "7",
  A: "ace", C: "ace", E: "ace", B: "bdfm", D: "bdfm", F: "bdfm", FX: "bdfm", M: "bdfm", G: "g", J: "jz", Z: "jz",
  L: "l", N: "nqrw", Q: "nqrw", R: "nqrw", W: "nqrw", GS: "s", FS: "s", H: "s", S: "s", SI: "sir",
};
const TERMINALS = {
  L01: "8 Av", L29: "Canarsie–Rockaway Pkwy", G22: "Court Sq", G36: "Church Av",
  A02: "Inwood–207 St", A65: "Ozone Park", H11: "Far Rockaway", F14: "Jamaica–179 St",
  G05: "Jamaica Center", R01: "Astoria–Ditmars Blvd", D43: "Coney Island", "701": "Flushing–Main St",
  "726": "34 St–Hudson Yards", "101": "Van Cortlandt–242 St", "142": "South Ferry",
  "401": "Woodlawn", "423": "Utica Av", "601": "Pelham Bay Park", "640": "Brooklyn Bridge",
};
const STATUS = ["INCOMING_AT", "STOPPED_AT", "IN_TRANSIT_TO"];
const DEC = new TextDecoder();

function readVarint(b, p) {
  let lo = 0, hi = 0, s = 0;
  while (p.i < b.length) {
    const byte = b[p.i++];
    if (s < 28) lo |= (byte & 0x7f) << s; else hi |= (byte & 0x7f) << (s - 28);
    if ((byte & 0x80) === 0) return hi * 268435456 + (lo >>> 0);
    s += 7;
  }
  return 0;
}
function parseMsg(b, start, end, fn) {
  const p = { i: start };
  while (p.i < end) {
    const tag = readVarint(b, p), num = tag >>> 3, wt = tag & 7;
    if (wt === 0) fn(num, readVarint(b, p));
    else if (wt === 1) p.i += 8;
    else if (wt === 2) { const len = readVarint(b, p); fn(num, [p.i, p.i + len]); p.i += len; }
    else if (wt === 5) p.i += 4;
    else break;
  }
}
const str = (b, r) => DEC.decode(b.subarray(r[0], r[1]));

function decodeFeed(buf, nowSec) {
  const trips = new Map(), vehicles = new Map();
  parseMsg(buf, 0, buf.length, (f, v) => {
    if (f !== 2 || !Array.isArray(v)) return;
    parseMsg(buf, v[0], v[1], (ef, ev) => {
      if (ef === 3) {
        let tripId = "", route = "", stops = [];
        parseMsg(buf, ev[0], ev[1], (tf, tv) => {
          if (tf === 1) parseMsg(buf, tv[0], tv[1], (df, dv) => { if (df === 1) tripId = str(buf, dv); if (df === 5) route = str(buf, dv); });
          if (tf === 2) {
            let stopId = "", time = 0;
            parseMsg(buf, tv[0], tv[1], (sf, sv) => {
              if (sf === 4) stopId = str(buf, sv);
              if ((sf === 2 || sf === 3) && !time) parseMsg(buf, sv[0], sv[1], (af, av) => { if (af === 2) time = av; });
            });
            if (stopId && time >= nowSec - 30) stops.push({ stopId, time });
          }
        });
        if (tripId && TRUNK_OF[route] && stops.length) trips.set(tripId, { route, stops });
      }
      if (ef === 4) {
        let tripId = "", route = "", stopId = "", status = 2;
        parseMsg(buf, ev[0], ev[1], (vf, vv) => {
          if (vf === 1) parseMsg(buf, vv[0], vv[1], (df, dv) => { if (df === 1) tripId = str(buf, dv); if (df === 5) route = str(buf, dv); });
          if (vf === 4) status = vv;
          if (vf === 7) stopId = str(buf, vv);
        });
        if (tripId && TRUNK_OF[route] && stopId) vehicles.set(tripId, { route, stopId, status });
      }
    });
  });

  const out = [];
  const cap = new Map();
  for (const [tripId, t] of trips) {
    const v = vehicles.get(tripId);
    const stopId = v?.stopId || t.stops[0].stopId;
    const nxt = t.stops.find((s) => s.stopId !== stopId && s.time >= nowSec) || t.stops.find((s) => s.time >= nowSec) || t.stops[0];
    const dir = stopId.endsWith("N") ? "N" : "S";
    const key = `${t.route}-${dir}`;
    if ((cap.get(key) || 0) >= 2) continue;
    cap.set(key, (cap.get(key) || 0) + 1);
    const lastId = t.stops[t.stops.length - 1]?.stopId.replace(/[NS]$/, "") || "";
    const headsign = TERMINALS[lastId] || (dir === "N" ? "Uptown / Manhattan" : "Downtown / Brooklyn");
    out.push({
      id: `${t.route}-${tripId}`,
      line: t.route.replace(/X$/, ""),
      trunk: TRUNK_OF[t.route],
      headsign,
      stopId,
      nextStopId: nxt.stopId,
      status: STATUS[v?.status ?? 2] || "IN_TRANSIT_TO",
      etaSec: Math.max(0, nxt.time - nowSec),
      upcoming: t.stops.slice(0, 3).map((s) => ({
        stopId: s.stopId,
        etaMin: Math.max(0, Math.round((s.time - nowSec) / 60)),
      })),
    });
  }
  return out;
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") return new Response(null, { headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,OPTIONS" } });
    const url = new URL(request.url);
    const raw = (url.searchParams.get("feeds") || "l,ace,nqrw").toLowerCase();
    const feeds = raw === "all" ? Object.keys(FEEDS) : [...new Set(raw.split(",").map((s) => s.trim()).filter((k) => FEEDS[k]))];
    const cache = typeof caches !== "undefined" ? caches.default : null;
    if (cache) { const hit = await cache.match(request); if (hit) return hit; }
    const nowSec = Math.floor(Date.now() / 1000);
    const results = await Promise.allSettled(feeds.map((k) => fetch(FEEDS[k]).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))));
    const trains = results.flatMap((r) => (r.status === "fulfilled" ? decodeFeed(new Uint8Array(r.value), nowSec) : []));
    const res = new Response(JSON.stringify({ updatedAt: nowSec, feeds, trains }), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=20, s-maxage=25, stale-while-revalidate=60",
        "Access-Control-Allow-Origin": "*",
      },
    });
    if (cache && ctx?.waitUntil) ctx.waitUntil(cache.put(request, res.clone()));
    return res;
  },
};
