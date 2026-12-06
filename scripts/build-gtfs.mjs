import fs from "node:fs";
import path from "node:path";
import AdmZip from "adm-zip";

const GTFS_URL = "http://web.mta.info/developers/data/nyct/subway/google_transit.zip";
const DATA_DIR = path.resolve("data");

const ROUTE_META = {
  "1": { trunk: "123", color: "#EE352E" },
  "2": { trunk: "123", color: "#EE352E" },
  "3": { trunk: "123", color: "#EE352E" },
  "4": { trunk: "456", color: "#00933C" },
  "5": { trunk: "456", color: "#00933C" },
  "6": { trunk: "456", color: "#00933C" },
  "6X": { trunk: "456", color: "#00933C" },
  "7": { trunk: "7", color: "#B933AD" },
  "7X": { trunk: "7", color: "#B933AD" },
  A: { trunk: "ACE", color: "#0039A6" },
  C: { trunk: "ACE", color: "#0039A6" },
  E: { trunk: "ACE", color: "#0039A6" },
  B: { trunk: "BDFM", color: "#FF6319" },
  D: { trunk: "BDFM", color: "#FF6319" },
  F: { trunk: "BDFM", color: "#FF6319" },
  FX: { trunk: "BDFM", color: "#FF6319" },
  M: { trunk: "BDFM", color: "#FF6319" },
  G: { trunk: "G", color: "#6CBE45" },
  J: { trunk: "JZ", color: "#996633" },
  Z: { trunk: "JZ", color: "#996633" },
  L: { trunk: "L", color: "#71767C" },
  N: { trunk: "NQRW", color: "#FCCC0A" },
  Q: { trunk: "NQRW", color: "#FCCC0A" },
  R: { trunk: "NQRW", color: "#FCCC0A" },
  W: { trunk: "NQRW", color: "#FCCC0A" },
  GS: { trunk: "S", color: "#808183" },
  FS: { trunk: "S", color: "#808183" },
  H: { trunk: "S", color: "#808183" },
  SI: { trunk: "SIR", color: "#0078C6" },
};

function parseCsvRows(text, onRow) {
  let i = 0;
  const len = text.length;
  const readField = () => {
    if (i >= len) return "";
    if (text[i] === '"') {
      i++;
      let out = "";
      while (i < len) {
        if (text[i] === '"') {
          if (text[i + 1] === '"') {
            out += '"';
            i += 2;
          } else {
            i++;
            break;
          }
        } else {
          out += text[i++];
        }
      }
      if (text[i] === ",") i++;
      return out;
    }
    const start = i;
    while (i < len && text[i] !== "," && text[i] !== "\n" && text[i] !== "\r") i++;
    const val = text.slice(start, i);
    if (text[i] === ",") i++;
    return val;
  };
  const readLine = () => {
    if (i >= len) return null;
    const row = [];
    while (i < len) {
      const hadComma = i > 0 && text[i - 1] === ",";
      if (text[i] === "\r") { i++; continue; }
      if (text[i] === "\n") {
        if (hadComma) row.push("");
        i++;
        break;
      }
      row.push(readField());
      if (i < len && (text[i] === "\n" || text[i] === "\r")) {
        if (text[i - 1] === ",") row.push("");
        if (text[i] === "\r") i++;
        if (text[i] === "\n") i++;
        break;
      }
    }
    return row;
  };

  if (text.charCodeAt(0) === 0xfeff) i = 1;
  const header = readLine();
  if (!header) return;
  let line;
  while ((line = readLine()) !== null) {
    if (line.length === 1 && line[0] === "") continue;
    const obj = {};
    for (let c = 0; c < header.length; c++) obj[header[c]] = line[c] ?? "";
    onRow(obj);
  }
}

function haversineMeters(lon1, lat1, lon2, lat2) {
  const R = 6371000;
  const toRad = Math.PI / 180;
  const p1 = lat1 * toRad;
  const p2 = lat2 * toRad;
  const dp = (lat2 - lat1) * toRad;
  const dl = (lon2 - lon1) * toRad;
  const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function round5(n) {
  return Math.round(n * 1e5) / 1e5;
}

function perpDistSq(p, a, b) {
  let x = a[0], y = a[1];
  let dx = b[0] - x, dy = b[1] - y;
  if (dx !== 0 || dy !== 0) {
    const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
    if (t > 1) { x = b[0]; y = b[1]; }
    else if (t > 0) { x += dx * t; y += dy * t; }
  }
  dx = p[0] - x;
  dy = p[1] - y;
  return dx * dx + dy * dy;
}

function simplifyDP(pts, sqTol) {
  if (pts.length <= 2) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [first, last] = stack.pop();
    let maxSq = 0;
    let idx = -1;
    for (let i = first + 1; i < last; i++) {
      const sq = perpDistSq(pts[i], pts[first], pts[last]);
      if (sq > maxSq) { maxSq = sq; idx = i; }
    }
    if (maxSq > sqTol && idx !== -1) {
      keep[idx] = 1;
      if (idx - first > 1) stack.push([first, idx]);
      if (last - idx > 1) stack.push([idx, last]);
    }
  }
  const out = [];
  for (let i = 0; i < pts.length; i++) if (keep[i]) out.push(pts[i]);
  return out;
}

async function main() {
  console.log(`Downloading ${GTFS_URL}...`);
  const res = await fetch(GTFS_URL, { redirect: "follow" });
  if (!res.ok) throw new Error(`Failed to fetch GTFS zip: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  console.log(`Downloaded ${(buf.length / 1024 / 1024).toFixed(2)} MB`);

  const zip = new AdmZip(buf);
  const readText = (name) => {
    const entry = zip.getEntry(name);
    if (!entry) throw new Error(`Missing ${name} in GTFS zip`);
    return entry.getData().toString("utf8");
  };

  // 1. Routes
  const routeColors = {};
  parseCsvRows(readText("routes.txt"), (r) => {
    if (ROUTE_META[r.route_id]) {
      routeColors[r.route_id] = ROUTE_META[r.route_id].color;
    } else if (r.route_color) {
      routeColors[r.route_id] = `#${r.route_color.replace(/^#/, "")}`;
    }
  });

  // 2. Stops (keep parent stations in output `stops`, use all stop coordinates for snapping)
  const stops = {};
  const allStopCoords = {};
  parseCsvRows(readText("stops.txt"), (s) => {
    const lat = Number(s.stop_lat);
    const lon = Number(s.stop_lon);
    allStopCoords[s.stop_id] = { lat, lon, name: s.stop_name };
    if (s.location_type === "1" || !s.parent_station) {
      stops[s.stop_id] = { name: s.stop_name, lat: round5(lat), lon: round5(lon) };
    }
  });

  // 3. Trips
  const trips = new Map();
  parseCsvRows(readText("trips.txt"), (t) => {
    if (!ROUTE_META[t.route_id] || !t.shape_id) return;
    trips.set(t.trip_id, { routeId: t.route_id, shapeId: t.shape_id });
  });

  // 4. Stop times -> unique (routeId, shapeId, stopSeq) patterns
  const tripStops = new Map();
  parseCsvRows(readText("stop_times.txt"), (st) => {
    if (!trips.has(st.trip_id)) return;
    let arr = tripStops.get(st.trip_id);
    if (!arr) {
      arr = [];
      tripStops.set(st.trip_id, arr);
    }
    arr.push([Number(st.stop_sequence), st.stop_id]);
  });

  const patterns = new Map();
  for (const [tripId, list] of tripStops) {
    list.sort((a, b) => a[0] - b[0]);
    const { routeId, shapeId } = trips.get(tripId);
    const seq = list.map((x) => x[1]);
    const key = `${routeId}|${shapeId}|${seq.join(",")}`;
    if (!patterns.has(key)) patterns.set(key, { routeId, shapeId, seq });
  }
  console.log(`Unique route-shape-stop patterns: ${patterns.size}`);

  // 5. Shapes
  const shapesRaw = new Map();
  parseCsvRows(readText("shapes.txt"), (sh) => {
    let arr = shapesRaw.get(sh.shape_id);
    if (!arr) {
      arr = [];
      shapesRaw.set(sh.shape_id, arr);
    }
    arr.push([Number(sh.shape_pt_sequence), Number(sh.shape_pt_lon), Number(sh.shape_pt_lat)]);
  });
  const shapes = new Map();
  for (const [shapeId, pts] of shapesRaw) {
    pts.sort((a, b) => a[0] - b[0]);
    shapes.set(shapeId, pts.map((p) => [p[1], p[2]]));
  }

  // 6. Build segments (canonical route-agnostic + route-specific override when different)
  const routeSpecific = new Map();
  const agnostic = new Map();

  for (const { routeId, shapeId, seq } of patterns.values()) {
    const pts = shapes.get(shapeId);
    if (!pts || pts.length < 2) continue;

    // Monotonic forward snap of each stop onto shape vertices
    const snapIdx = [];
    let prev = 0;
    for (const sid of seq) {
      const sc = allStopCoords[sid];
      if (!sc) { snapIdx.push(prev); continue; }
      let bestI = prev;
      let bestD = Infinity;
      for (let i = prev; i < pts.length; i++) {
        const d = haversineMeters(sc.lon, sc.lat, pts[i][0], pts[i][1]);
        if (d < bestD) { bestD = d; bestI = i; }
      }
      snapIdx.push(bestI);
      prev = bestI;
    }

    for (let i = 0; i < seq.length - 1; i++) {
      const fromId = seq[i];
      const toId = seq[i + 1];
      const i1 = snapIdx[i];
      const i2 = snapIdx[i + 1];
      let slice = [];
      for (let k = i1; k <= i2; k++) {
        const pt = [round5(pts[k][0]), round5(pts[k][1])];
        const last = slice[slice.length - 1];
        if (!last || last[0] !== pt[0] || last[1] !== pt[1]) slice.push(pt);
      }
      if (slice.length < 2) {
        const a = allStopCoords[fromId];
        const b = allStopCoords[toId];
        if (!a || !b) continue;
        slice = [[round5(a.lon), round5(a.lat)], [round5(b.lon), round5(b.lat)]];
      }
      const cumDist = [0];
      for (let k = 1; k < slice.length; k++) {
        const d = haversineMeters(slice[k - 1][0], slice[k - 1][1], slice[k][0], slice[k][1]);
        cumDist.push(Math.round((cumDist[k - 1] + d) * 10) / 10);
      }
      const seg = { coords: slice, cumDist, totalDist: cumDist[cumDist.length - 1] };
      const agKey = `${fromId}:${toId}`;
      if (!agnostic.has(agKey)) agnostic.set(agKey, seg);
      const rKey = `${routeId}:${fromId}:${toId}`;
      if (!routeSpecific.has(rKey)) routeSpecific.set(rKey, seg);
    }
  }

  const segments = {};
  for (const [k, seg] of agnostic) segments[k] = seg;
  let overrideCount = 0;
  for (const [k, seg] of routeSpecific) {
    const [, fromId, toId] = k.split(":");
    const ag = agnostic.get(`${fromId}:${toId}`);
    if (!ag || JSON.stringify(seg.coords) !== JSON.stringify(ag.coords)) {
      segments[k] = seg;
      overrideCount++;
    }
  }

  // 7. Build simplified GeoJSON tracks across all 11 trunks / 29 routes
  const features = [];
  const seenTrack = new Set();
  for (const { routeId, shapeId } of patterns.values()) {
    const pts = shapes.get(shapeId);
    if (!pts || pts.length < 2) continue;
    const simp = simplifyDP(pts, 0.00012 * 0.00012).map(([lon, lat]) => [round5(lon), round5(lat)]);
    if (simp.length < 2) continue;
    const sig = `${routeId}|${simp[0][0]},${simp[0][1]}|${simp[simp.length - 1][0]},${simp[simp.length - 1][1]}|${simp.length}`;
    if (seenTrack.has(sig)) continue;
    seenTrack.add(sig);
    const meta = ROUTE_META[routeId];
    features.push({
      type: "Feature",
      properties: {
        routeId,
        trunk: meta.trunk,
        color: routeColors[routeId] || meta.color,
      },
      geometry: {
        type: "LineString",
        coordinates: simp,
      },
    });
  }

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tracksPath = path.join(DATA_DIR, "mta-tracks.geojson");
  const segsPath = path.join(DATA_DIR, "mta-segments.json");
  fs.writeFileSync(tracksPath, JSON.stringify({ type: "FeatureCollection", features }));
  fs.writeFileSync(segsPath, JSON.stringify({ stops, segments }));

  const tracksKb = (fs.statSync(tracksPath).size / 1024).toFixed(1);
  const segsKb = (fs.statSync(segsPath).size / 1024).toFixed(1);
  console.log(`Wrote ${tracksPath} (${tracksKb} KB, ${features.length} features)`);
  console.log(`Wrote ${segsPath} (${segsKb} KB, ${Object.keys(stops).length} stops, ${agnostic.size} agnostic + ${overrideCount} route overrides = ${Object.keys(segments).length} segment entries)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
