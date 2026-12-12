/**
 * Modular real-time NYC subway engine for MapLibre GL JS v5.24.1.
 * Handles GTFS track/segment loading, 30fps monotonic curved gliding,
 * Scheduled offline fallback, hover feature-state tooltips, and on-demand
 * GTFS-RT FeedEntity protobuf inspection.
 */
(() => {
  const POLL_INTERVAL_MS = 25000;
  const FRAME_INTERVAL_MS = 33;
  const POLL_TIMEOUT_MS = 4000;
  const INSPECT_TIMEOUT_MS = 6000;

  const clamp = (v, min, max) => (v < min ? min : v > max ? max : v);
  const baseStopId = (sid) => (sid ? String(sid).replace(/[NS]$/, "") : "");

  function escapeHtml(s) {
    return String(s).replace(/[&<>]/g, (c) => (c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;"));
  }

  function highlightJson(obj) {
    const json = JSON.stringify(obj, null, 2);
    return json.replace(
      /("(\\u[\da-fA-F]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        if (match.startsWith('"')) {
          if (/:$/.test(match)) {
            const q = match.lastIndexOf('"') + 1;
            return `<span class="tok-k">${escapeHtml(match.slice(0, q))}</span>${escapeHtml(match.slice(q))}`;
          }
          return `<span class="tok-s">${escapeHtml(match)}</span>`;
        }
        if (match === "true" || match === "false") return `<span class="tok-b">${match}</span>`;
        if (match === "null") return `<span class="tok-null">${match}</span>`;
        return `<span class="tok-n">${match}</span>`;
      }
    );
  }

  function buildPolySegment(coords) {
    if (!Array.isArray(coords) || coords.length < 2) return null;
    const cumDist = [0];
    for (let i = 1; i < coords.length; i++) {
      const dx = (coords[i][0] - coords[i - 1][0]) * 85000;
      const dy = (coords[i][1] - coords[i - 1][1]) * 111000;
      cumDist.push(cumDist[i - 1] + Math.hypot(dx, dy));
    }
    return { coords, cumDist, totalDist: cumDist[cumDist.length - 1] };
  }

  function interpolateSegment(seg, t) {
    if (!seg || !seg.coords || !seg.coords.length) return null;
    const coords = seg.coords;
    if (coords.length === 1 || seg.totalDist <= 0 || t <= 0) return coords[0];
    if (t >= 1) return coords[coords.length - 1];
    const cumDist = seg.cumDist;
    const target = t * seg.totalDist;
    let lo = 0;
    let hi = cumDist.length - 2;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (cumDist[mid + 1] < target) lo = mid + 1;
      else if (cumDist[mid] > target) hi = mid - 1;
      else {
        lo = mid;
        break;
      }
    }
    lo = clamp(lo, 0, cumDist.length - 2);
    const d0 = cumDist[lo];
    const span = cumDist[lo + 1] - d0;
    const frac = span > 0 ? clamp((target - d0) / span, 0, 1) : 0;
    const [x1, y1] = coords[lo];
    const [x2, y2] = coords[lo + 1];
    return [x1 + (x2 - x1) * frac, y1 + (y2 - y1) * frac];
  }

  window.createTrainController = function createTrainController(opts) {
    const $ = (s) => document.querySelector(s);
    const {
      TRUNKS,
      LINE_TRUNK,
      getActiveTrunks,
      getTransitMode,
      isPlain,
      isMobile,
      reducedMotion,
      onStatusChange,
      onBeforeOpenCard,
      endpointBase,
    } = opts;

    const tc = $("#transit-card");
    const tooltip = $("#train-tooltip");
    const tcLine = $("#tc-line");
    const tcDir = $("#tc-dir");
    const tcSub = $("#tc-sub");
    const tcRefresh = $("#tc-refresh");
    const tcStops = $("#tc-stops");
    const tcProtoMeta = $("#tc-proto-meta");
    const tcProto = $("#tc-proto");
    const btnCopyProto = $("#btn-copy-proto");

    let map = null;
    let mapLoaded = false;
    let tracksData = null;
    let stopsData = {};
    let stopsLoaded = false;
    let segmentsData = null;
    let ensureInflight = null;
    let hoverBound = false;
    let copyBound = false;

    const trainStates = new Map();
    let simTrains = [];
    let isLive = false;
    let selectedTripId = null;
    let hoveredTripId = null;
    let lastInspectedJson = "";

    let pollTimer = 0;
    let countdownTimer = 0;
    let nextPollAt = 0;
    let activeTrainCtrl = null;
    let inspectCtrl = null;
    let rafId = 0;
    let lastFrameTime = 0;

    function getStop(sid) {
      if (!sid) return null;
      const base = baseStopId(sid);
      return segmentsData?.stops?.[sid] || segmentsData?.stops?.[base] || stopsData[sid] || stopsData[base] || null;
    }

    function resolveHeadsign(tr) {
      if (tr.lastStopId) {
        const term = getStop(tr.lastStopId);
        if (term?.name && (!tr.headsign || tr.headsign === "Uptown / Bronx" || tr.headsign === "Downtown / Brooklyn")) {
          return term.name;
        }
      }
      return tr.headsign || (tr.direction === "N" ? "Northbound" : "Southbound");
    }

    function findSegment(tr) {
      if (!tr.fromStopId || !tr.toStopId || tr.fromStopId === tr.toStopId) return null;
      const segs = segmentsData?.segments;
      if (segs) {
        const baseRoute = (tr.routeId || tr.line || "").replace(/X$/, "");
        const hit =
          segs[`${tr.routeId}:${tr.fromStopId}:${tr.toStopId}`] ||
          segs[`${baseRoute}:${tr.fromStopId}:${tr.toStopId}`] ||
          segs[`${tr.fromStopId}:${tr.toStopId}`];
        if (hit && hit.coords && hit.coords.length >= 2) return hit;
      }
      const s1 = getStop(tr.fromStopId);
      const s2 = getStop(tr.toStopId);
      if (s1 && s2) return buildPolySegment([[s1.lon, s1.lat], [s2.lon, s2.lat]]);
      return null;
    }

    function computeRawT(tr, nowSec) {
      if (tr.currentStatus === "STOPPED_AT" || tr.fromStopId === tr.toStopId) return 1;
      if (tr.arrTime > tr.depTime) {
        return clamp((nowSec - tr.depTime) / (tr.arrTime - tr.depTime), 0, 1);
      }
      return tr.currentStatus === "INCOMING_AT" ? 0.92 : 0.5;
    }

    function getTrainLngLat(st) {
      if (st.seg) return interpolateSegment(st.seg, st.visualT);
      const s = getStop(st.toStopId) || getStop(st.fromStopId);
      return s ? [s.lon, s.lat] : null;
    }

    function updateSimTrains() {
      if (!tracksData) return;
      const active = getActiveTrunks();
      simTrains = [];
      const seen = new Set();
      for (const f of tracksData.features) {
        const tr = f.properties.trunk;
        if (!active.has(tr) || seen.has(tr)) continue;
        const coords = f.geometry?.coordinates;
        if (!coords || coords.length < 4) continue;
        const seg = buildPolySegment(coords);
        if (!seg || seg.totalDist <= 0) continue;
        seen.add(tr);
        const rawRoute = f.properties.routeId || f.properties.route_id || tr;
        const line = rawRoute.replace(/X$/, "");
        const meta = LINE_TRUNK[rawRoute] || LINE_TRUNK[line] || TRUNKS[0];
        simTrains.push({
          id: `sim-${tr}`,
          tripId: `sim-${tr}`,
          routeId: rawRoute,
          line,
          trunk: tr,
          color: meta.color,
          fg: meta.fg,
          direction: seen.size % 2 === 0 ? "N" : "S",
          headsign: line === "L" ? "8 Av" : line === "G" ? "Court Sq" : `${line} Local`,
          currentStatus: "IN_TRANSIT_TO",
          seg,
          visualT: ((seen.size * 0.23) % 0.8) + 0.1,
          dirSign: seen.size % 2 === 0 ? 1 : -1,
          upcoming: [],
        });
      }
    }

    function clearHover() {
      if (hoveredTripId && mapLoaded && map?.getSource("trains")) {
        try {
          map.setFeatureState({ source: "trains", id: hoveredTripId }, { hover: false });
        } catch {}
      }
      hoveredTripId = null;
      if (map) map.getCanvas().style.cursor = "";
      if (tooltip) {
        tooltip.classList.remove("is-open");
        tooltip.setAttribute("aria-hidden", "true");
      }
    }

    function renderTooltip(props, point) {
      if (!tooltip) return;
      const isSim = String(props.tripId || "").startsWith("sim-");
      const dirLabel = isSim ? "Scheduled" : props.direction === "N" ? "Northbound" : props.direction === "S" ? "Southbound" : "In Transit";
      const stopName = getStop(props.toStopId)?.name;
      const verb = props.status === "STOPPED_AT" ? "At" : "Next";
      const stopText = stopName ? `${verb}: ${stopName}` : props.headsign || "In Transit";
      tooltip.innerHTML =
        `<span class="tt-badge" style="background:${escapeHtml(props.color)};color:${escapeHtml(props.fg)}">${escapeHtml(props.line)}</span>` +
        `<span> Train · ${escapeHtml(dirLabel)} · ${escapeHtml(stopText)}</span>`;
      tooltip.classList.add("is-open");
      tooltip.setAttribute("aria-hidden", "false");

      const rect = tooltip.getBoundingClientRect();
      const pad = 12;
      const left = clamp(point.x - rect.width / 2, pad, Math.max(pad, window.innerWidth - rect.width - pad));
      const top = clamp(point.y - rect.height - 16, pad, Math.max(pad, window.innerHeight - rect.height - pad));
      tooltip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
    }

    function buildFeatures(dt, nowSec) {
      if (getTransitMode() === "off") return [];
      const active = getActiveTrunks();
      const rmOn = reducedMotion();
      const feats = [];

      if (isLive && trainStates.size) {
        for (const st of trainStates.values()) {
          if (!active.has(st.trunk)) continue;
          if (!rmOn) {
            if (st.pending) {
              st.visualT = Math.min(1, st.visualT + dt * 1.4);
              if (st.visualT >= 0.999) {
                const next = st.pending;
                Object.assign(st, next, { visualT: 0, pending: null });
              }
            } else {
              const desiredT = computeRawT(st, nowSec);
              const floorT = Math.max(st.visualT, desiredT);
              st.visualT += (floorT - st.visualT) * Math.min(1, dt * 3.0);
            }
          } else {
            st.visualT = computeRawT(st, nowSec);
          }

          const lngLat = getTrainLngLat(st);
          if (!lngLat) continue;
          feats.push({
            type: "Feature",
            properties: {
              id: st.id,
              tripId: st.tripId,
              routeId: st.routeId,
              line: st.line,
              color: st.color,
              fg: st.fg,
              direction: st.direction,
              headsign: resolveHeadsign(st),
              toStopId: st.toStopId,
              status: st.currentStatus,
            },
            geometry: { type: "Point", coordinates: lngLat },
          });
        }
      } else {
        for (const tr of simTrains) {
          if (!active.has(tr.trunk)) continue;
          if (!rmOn && tr.seg && tr.seg.totalDist > 0) {
            // Steady ~14 m/s simulated cruising speed along curved track
            const step = (dt * 140) / tr.seg.totalDist;
            tr.visualT += tr.dirSign * step;
            if (tr.visualT >= 0.96) {
              tr.visualT = 0.96;
              tr.dirSign = -1;
            } else if (tr.visualT <= 0.04) {
              tr.visualT = 0.04;
              tr.dirSign = 1;
            }
          }
          const lngLat = interpolateSegment(tr.seg, tr.visualT);
          if (!lngLat) continue;
          feats.push({
            type: "Feature",
            properties: {
              id: tr.id,
              tripId: tr.tripId,
              routeId: tr.routeId,
              line: tr.line,
              color: tr.color,
              fg: tr.fg,
              direction: tr.direction,
              headsign: tr.headsign,
              toStopId: "",
              status: tr.currentStatus,
            },
            geometry: { type: "Point", coordinates: lngLat },
          });
        }
      }
      return feats;
    }

    function pushFrame(dt) {
      if (!mapLoaded || !map) return;
      const src = map.getSource("trains");
      if (!src) return;
      src.setData({
        type: "FeatureCollection",
        features: buildFeatures(dt, Date.now() / 1000),
      });
    }

    function animationLoop(now) {
      if (reducedMotion()) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animationLoop);
      if (!lastFrameTime) {
        lastFrameTime = now;
        return;
      }
      const elapsed = now - lastFrameTime;
      if (elapsed < FRAME_INTERVAL_MS) return;
      const dt = Math.min(0.12, elapsed / 1000);
      lastFrameTime = now;
      if (mapLoaded && !document.hidden && !isPlain() && getTransitMode() !== "off") {
        pushFrame(dt);
      }
    }

    function ensureAnimationLoop() {
      if (reducedMotion() || rafId) return;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(animationLoop);
    }

    function updateRefreshBadge() {
      if (!tcRefresh) return;
      if (!isLive) {
        tcRefresh.textContent = "Sched";
        return;
      }
      if (!nextPollAt) {
        tcRefresh.textContent = "Live";
        return;
      }
      const rem = Math.max(0, Math.ceil((nextPollAt - Date.now()) / 1000));
      tcRefresh.textContent = rem > 0 ? `${rem}s` : "Sync…";
    }

    async function fetchInspectPayload(tr) {
      if (!tcProto || !tcProtoMeta) return;
      if (inspectCtrl) inspectCtrl.abort();
      const ctrl = new AbortController();
      inspectCtrl = ctrl;
      let timedOut = false;
      const tm = setTimeout(() => {
        timedOut = true;
        ctrl.abort();
      }, INSPECT_TIMEOUT_MS);
      try {
        const sep = endpointBase.includes("?") ? "&" : "?";
        const url = `${endpointBase}${sep}tripId=${encodeURIComponent(tr.tripId)}&route=${encodeURIComponent(tr.routeId || tr.line)}`;
        const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (ctrl.signal.aborted || selectedTripId !== tr.tripId) return;
        const payload = {
          feed: data.feed,
          tripId: data.tripId,
          header: data.header,
          entities: data.entities,
        };
        lastInspectedJson = JSON.stringify(payload, null, 2);
        const prevScroll = tcProto.scrollTop;
        tcProtoMeta.textContent = `NYCT-V2 · FEED ${String(data.feed || "").toUpperCase()}`;
        tcProto.innerHTML = highlightJson(payload);
        tcProto.scrollTop = prevScroll;
      } catch (err) {
        if ((ctrl.signal.aborted && !timedOut) || selectedTripId !== tr.tripId) return;
        const fallback = {
          tripId: tr.tripId,
          routeId: tr.routeId,
          trainId: tr.trainId || null,
          track: tr.track || null,
          status: tr.currentStatus,
          error: err?.message || "Unavailable",
        };
        lastInspectedJson = JSON.stringify(fallback, null, 2);
        tcProtoMeta.textContent = "TELEMETRY FALLBACK";
        tcProto.innerHTML = highlightJson(fallback);
      } finally {
        clearTimeout(tm);
        if (inspectCtrl === ctrl) inspectCtrl = null;
      }
    }

    function openInspector(tripId, skipFetch = false) {
      const tr = isLive && trainStates.size ? trainStates.get(tripId) : simTrains.find((x) => x.tripId === tripId);
      if (!tr) return;
      if (onBeforeOpenCard) onBeforeOpenCard();
      const sameTrip = selectedTripId === tr.tripId;
      selectedTripId = tr.tripId;

      tcLine.textContent = tr.line;
      tcLine.style.cssText = `background:${tr.color};color:${tr.fg}`;
      tcDir.textContent = `→ ${resolveHeadsign(tr)}`;

      const statusText =
        tr.currentStatus === "STOPPED_AT" ? "At Station"
        : tr.currentStatus === "INCOMING_AT" ? "Arriving"
        : "In Transit";
      const subParts = [statusText];
      if (tr.trainId) subParts.push(tr.trainId);
      if (tr.track) subParts.push(`Trk ${tr.track}`);
      else if (!isLive) subParts.push("Scheduled");
      tcSub.textContent = subParts.join(" · ");

      const stopItems = (tr.upcoming || []).slice(0, 3).map((u) => {
        const name = escapeHtml(getStop(u.stopId)?.name || u.stop || u.stopId);
        const eta = u.etaMin <= 0 ? "Due" : `${u.etaMin}m`;
        return `<li><span>${name}</span><span class="tc-eta">${eta}</span></li>`;
      });
      tcStops.innerHTML = stopItems.length
        ? stopItems.join("")
        : `<li><span>Running on ${escapeHtml(tr.line)} corridor</span><span class="tc-eta">${isLive ? "Live" : "Sched"}</span></li>`;

      updateRefreshBadge();
      tc.classList.add("is-open");

      if (!isLive) {
        const schedObj = {
          mode: "scheduled_fallback",
          routeId: tr.routeId || tr.line,
          trunk: tr.trunk,
          status: tr.currentStatus,
          note: "Live GTFS-RT FeedEntity decodes when /api/trains is served.",
        };
        lastInspectedJson = JSON.stringify(schedObj, null, 2);
        tcProtoMeta.textContent = "SCHEDULED FALLBACK";
        tcProto.innerHTML = highlightJson(schedObj);
        return;
      }

      if (!skipFetch) {
        if (!sameTrip) {
          tcProtoMeta.textContent = "NYCT-V2 · FEEDENTITY";
          tcProto.textContent = `Fetching decoded FeedEntity (${tr.routeId})…`;
        }
        fetchInspectPayload(tr);
      }
    }

    function showCardStale(subText, stopText, badgeText, metaText) {
      if (!tc.classList.contains("is-open")) return;
      tcSub.textContent = subText;
      tcStops.innerHTML = `<li><span>${escapeHtml(stopText)}</span><span class="tc-eta">—</span></li>`;
      if (tcRefresh && badgeText) tcRefresh.textContent = badgeText;
      if (tcProtoMeta && metaText) tcProtoMeta.textContent = metaText;
    }

    function closeInspector() {
      if (inspectCtrl) {
        inspectCtrl.abort();
        inspectCtrl = null;
      }
      if (!tc.classList.contains("is-open") && !selectedTripId) return false;
      selectedTripId = null;
      tc.classList.remove("is-open");
      return true;
    }

    function reconcileTrains(apiTrains, nowSec) {
      const nextIds = new Set();
      for (const tr of apiTrains) {
        if (!tr.tripId || nextIds.has(tr.tripId)) continue;
        nextIds.add(tr.tripId);
        const meta = LINE_TRUNK[tr.routeId] || LINE_TRUNK[tr.line] || TRUNKS[0];
        const segKey = `${tr.routeId}:${tr.fromStopId}:${tr.toStopId}`;
        const existing = trainStates.get(tr.tripId);

        if (!existing) {
          trainStates.set(tr.tripId, {
            ...tr,
            trunk: meta.id,
            color: meta.color,
            fg: meta.fg,
            segKey,
            seg: findSegment(tr),
            visualT: computeRawT(tr, nowSec),
            pending: null,
          });
        } else if (existing.segKey === segKey) {
          Object.assign(existing, {
            depTime: tr.depTime,
            arrTime: tr.arrTime,
            currentStatus: tr.currentStatus,
            upcoming: tr.upcoming,
            track: tr.track,
            trainId: tr.trainId,
            headsign: tr.headsign,
            lastStopId: tr.lastStopId,
            trunk: meta.id,
            color: meta.color,
            fg: meta.fg,
          });
        } else if (!reducedMotion() && existing.toStopId === tr.fromStopId && existing.visualT < 0.98) {
          existing.pending = {
            ...tr,
            trunk: meta.id,
            color: meta.color,
            fg: meta.fg,
            segKey,
            seg: findSegment(tr),
          };
        } else {
          trainStates.set(tr.tripId, {
            ...tr,
            trunk: meta.id,
            color: meta.color,
            fg: meta.fg,
            segKey,
            seg: findSegment(tr),
            visualT: computeRawT(tr, nowSec),
            pending: null,
          });
        }
      }

      for (const tid of trainStates.keys()) {
        if (!nextIds.has(tid)) {
          trainStates.delete(tid);
          if (hoveredTripId === tid) clearHover();
        }
      }
    }

    function schedulePoll() {
      if (pollTimer) clearTimeout(pollTimer);
      if (isPlain() || getTransitMode() === "off" || location.protocol === "file:") {
        nextPollAt = 0;
        pollTimer = 0;
        return;
      }
      nextPollAt = Date.now() + POLL_INTERVAL_MS;
      updateRefreshBadge();
      pollTimer = setTimeout(poll, POLL_INTERVAL_MS);
    }

    async function poll() {
      const mode = getTransitMode();
      if (document.visibilityState !== "visible" || isPlain() || mode === "off" || location.protocol === "file:") return;
      const active = getActiveTrunks();
      const feeds =
        mode === "all"
          ? "all"
          : [...new Set([...active].flatMap((id) => (TRUNKS.find((t) => t.id === id)?.feed || "").split(",")).filter(Boolean))].join(",");
      if (!feeds) return;

      if (activeTrainCtrl) activeTrainCtrl.abort();
      const ctrl = new AbortController();
      activeTrainCtrl = ctrl;
      let timedOut = false;
      const tm = setTimeout(() => {
        timedOut = true;
        ctrl.abort();
      }, POLL_TIMEOUT_MS);

      try {
        const sep = endpointBase.includes("?") ? "&" : "?";
        const res = await fetch(`${endpointBase}${sep}feeds=${encodeURIComponent(feeds)}`, {
          signal: ctrl.signal,
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (ctrl.signal.aborted) return;
        if (!Array.isArray(data.trains) || !data.trains.length) throw new Error("Empty trains");

        reconcileTrains(data.trains, Date.now() / 1000);
        isLive = true;
        onStatusChange(true, trainStates.size);
        schedulePoll();
        if (mapLoaded && getTransitMode() !== "off") pushFrame(0);
        if (selectedTripId) {
          if (selectedTripId.startsWith("sim-")) {
            closeInspector();
          } else if (trainStates.has(selectedTripId)) {
            openInspector(selectedTripId, false);
          } else {
            showCardStale("Trip completed · Removed from feed", "No longer active on MTA feed", "Ended", "TRIP COMPLETED");
          }
        }
      } catch {
        if (ctrl.signal.aborted && !timedOut) return;
        isLive = false;
        onStatusChange(false, 0);
        schedulePoll();
        if (mapLoaded && getTransitMode() !== "off") pushFrame(0);
        if (selectedTripId && !selectedTripId.startsWith("sim-")) {
          showCardStale("Feed offline · Scheduled fallback", "Live telemetry paused", "Sched", "OFFLINE FALLBACK");
        }
      } finally {
        clearTimeout(tm);
        if (activeTrainCtrl === ctrl) activeTrainCtrl = null;
      }
    }

    function applyFilters() {
      if (!mapLoaded || !map) return;
      if (!map.getLayer("subway-active")) {
        ensureSubwayLayers().then((ok) => {
          if (ok && map.getLayer("subway-active")) applyFilters();
        });
        return;
      }
      const mode = getTransitMode();
      const ctxVis = mode === "off" ? "none" : "visible";
      const active = getActiveTrunks();
      const actList = [...active];

      if (mode === "off") {
        if (activeTrainCtrl) activeTrainCtrl.abort();
        if (pollTimer) {
          clearTimeout(pollTimer);
          pollTimer = 0;
        }
        nextPollAt = 0;
        clearHover();
        closeInspector();
      } else if (selectedTripId) {
        const tr = isLive && trainStates.size ? trainStates.get(selectedTripId) : simTrains.find((x) => x.tripId === selectedTripId);
        if (tr && !active.has(tr.trunk)) closeInspector();
      }
      if (map.getLayer("subway-context")) map.setLayoutProperty("subway-context", "visibility", ctxVis);
      if (map.getLayer("subway-active")) {
        map.setLayoutProperty("subway-active", "visibility", ctxVis);
        map.setFilter("subway-active", actList.length ? ["in", ["get", "trunk"], ["literal", actList]] : ["==", "trunk", "__none__"]);
      }
      const stopFilter = actList.length
        ? ["any", ...actList.map((t) => ["in", t, ["get", "trunks"]])]
        : ["==", "name", "__none__"];
      if (map.getLayer("subway-stops-circle")) {
        map.setLayoutProperty("subway-stops-circle", "visibility", ctxVis);
        map.setFilter("subway-stops-circle", stopFilter);
      }
      if (map.getLayer("subway-stops-label")) {
        map.setLayoutProperty("subway-stops-label", "visibility", ctxVis);
        map.setFilter("subway-stops-label", stopFilter);
      }
      ["trains-hit", "trains-circle", "trains-label"].forEach((id) => {
        if (map.getLayer(id)) map.setLayoutProperty(id, "visibility", ctxVis);
      });

      updateSimTrains();
      pushFrame(0);
    }

    function onPlainEnter() {
      clearHover();
      if (activeTrainCtrl) activeTrainCtrl.abort();
      if (inspectCtrl) inspectCtrl.abort();
      if (pollTimer) {
        clearTimeout(pollTimer);
        pollTimer = 0;
      }
      nextPollAt = 0;
    }

    function onPlainExit() {
      clearHover();
      if (mapLoaded && map && getTransitMode() !== "off") {
        pushFrame(0);
        ensureAnimationLoop();
        poll();
      }
    }

    function handleMapClick(e) {
      if (!mapLoaded || !map) return false;
      const layers = ["trains-hit", "trains-circle"].filter((id) => map.getLayer(id));
      if (!layers.length) return false;
      const hit = map.queryRenderedFeatures(e.point, { layers });
      if (!hit || !hit.length) return false;
      const f = hit[0];
      openInspector(f.properties.tripId || f.properties.id);
      return true;
    }

    function onPageShow() {
      if (!mapLoaded || !map || isPlain() || getTransitMode() === "off") return;
      pushFrame(0);
      ensureAnimationLoop();
      if (!countdownTimer) countdownTimer = setInterval(updateRefreshBadge, 1000);
      poll();
    }

    const REQUIRED_SOURCES = ["subway-lines", "subway-stops", "trains"];
    const REQUIRED_LAYERS = [
      "subway-context",
      "subway-active",
      "subway-stops-circle",
      "subway-stops-label",
      "trains-hit",
      "trains-circle",
      "trains-label",
    ];

    function hasAllLayers() {
      return Boolean(
        map &&
          REQUIRED_SOURCES.every((id) => map.getSource(id)) &&
          REQUIRED_LAYERS.every((id) => map.getLayer(id))
      );
    }

    async function ensureSubwayLayers() {
      if (!map) return false;
      if (hasAllLayers()) return true;
      if (ensureInflight) return ensureInflight;

      ensureInflight = (async () => {
        try {
          if (!tracksData) {
            let tracksRes = await fetch("data/mta-tracks.geojson");
            if (!tracksRes.ok) {
              console.error("[trains] Failed mta-tracks.geojson HTTP", tracksRes.status);
              tracksRes = await fetch("data/subway-lines.geojson");
            }
            if (!tracksRes.ok) throw new Error(`Track GeoJSON HTTP ${tracksRes.status}`);
            tracksData = await tracksRes.json();
          }

          if (!segmentsData) {
            const segsRes = await fetch("data/mta-segments.json");
            if (!segsRes.ok) console.error("[trains] mta-segments.json HTTP", segsRes.status);
            else segmentsData = await segsRes.json();
          }

          if (!stopsLoaded) {
            const stopsRes = await fetch("data/subway-stops.json");
            if (!stopsRes.ok) throw new Error(`subway-stops.json HTTP ${stopsRes.status}`);
            stopsData = await stopsRes.json();
            stopsLoaded = true;
          }

          const stopsGeo = {
            type: "FeatureCollection",
            features: Object.entries(stopsData).map(([id, s]) => ({
              type: "Feature",
              properties: { id, name: s.name, trunks: s.trunks },
              geometry: { type: "Point", coordinates: [s.lon, s.lat] },
            })),
          };

          if (!map.getSource("subway-lines")) map.addSource("subway-lines", { type: "geojson", data: tracksData });
          if (!map.getSource("subway-stops")) map.addSource("subway-stops", { type: "geojson", data: stopsGeo });
          if (!map.getSource("trains")) {
            map.addSource("trains", {
              type: "geojson",
              promoteId: "tripId",
              data: { type: "FeatureCollection", features: [] },
            });
          }

          const firstSymbolId = map.getStyle()?.layers?.find((l) => l.type === "symbol")?.id;

          if (!map.getLayer("subway-context")) {
            map.addLayer(
              {
                id: "subway-context",
                type: "line",
                source: "subway-lines",
                layout: { "line-join": "round", "line-cap": "round" },
                paint: {
                  "line-color": ["get", "color"],
                  "line-opacity": 0.14,
                  "line-width": ["interpolate", ["linear"], ["zoom"], 10.5, 1.0, 14, 2.0],
                },
              },
              firstSymbolId
            );
          }

          if (!map.getLayer("subway-active")) {
            map.addLayer(
              {
                id: "subway-active",
                type: "line",
                source: "subway-lines",
                layout: { "line-join": "round", "line-cap": "round" },
                paint: {
                  "line-color": ["get", "color"],
                  "line-opacity": 0.58,
                  "line-width": ["interpolate", ["linear"], ["zoom"], 10.5, 1.5, 14, 2.7],
                },
              },
              firstSymbolId
            );
          }

          if (!map.getLayer("subway-stops-circle")) {
            map.addLayer(
              {
                id: "subway-stops-circle",
                type: "circle",
                source: "subway-stops",
                minzoom: 11.8,
                paint: {
                  "circle-radius": ["interpolate", ["linear"], ["zoom"], 12, 2.2, 15, 4.2],
                  "circle-color": "#FFFFFF",
                  "circle-stroke-color": "#27272A",
                  "circle-stroke-width": 1.2,
                },
              },
              firstSymbolId
            );
          }

          if (!map.getLayer("subway-stops-label")) {
            map.addLayer(
              {
                id: "subway-stops-label",
                type: "symbol",
                source: "subway-stops",
                minzoom: 13.5,
                layout: {
                  "text-field": ["get", "name"],
                  "text-size": 10.5,
                  "text-offset": [0, 1.1],
                  "text-anchor": "top",
                  "text-font": ["Noto Sans Regular"],
                },
                paint: {
                  "text-color": "#3F3F46",
                  "text-halo-color": "rgba(255,255,255,0.92)",
                  "text-halo-width": 1.5,
                },
              },
              firstSymbolId
            );
          }

          if (!map.getLayer("trains-hit")) {
            map.addLayer({
              id: "trains-hit",
              type: "circle",
              source: "trains",
              paint: { "circle-radius": 16, "circle-opacity": 0 },
            });
          }

          if (!map.getLayer("trains-circle")) {
            map.addLayer({
              id: "trains-circle",
              type: "circle",
              source: "trains",
              paint: {
                "circle-radius": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  10.5,
                  ["case", ["boolean", ["feature-state", "hover"], false], 9, 5],
                  12.5,
                  ["case", ["boolean", ["feature-state", "hover"], false], 10.5, 7],
                  15,
                  ["case", ["boolean", ["feature-state", "hover"], false], 12, 8.5],
                ],
                "circle-color": ["get", "color"],
                "circle-opacity": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  10.5,
                  ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.72],
                  14,
                  ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.92],
                ],
                "circle-stroke-color": "#FFFFFF",
                "circle-stroke-width": ["case", ["boolean", ["feature-state", "hover"], false], 2.5, 1.5],
              },
            });
          }

          if (!map.getLayer("trains-label")) {
            map.addLayer({
              id: "trains-label",
              type: "symbol",
              source: "trains",
              layout: {
                "text-field": ["get", "line"],
                "text-size": ["interpolate", ["linear"], ["zoom"], 10.5, 7, 13, 8.5, 15, 10],
                "text-font": ["Noto Sans Bold"],
                "text-allow-overlap": true,
              },
              paint: {
                "text-color": ["get", "fg"],
                "text-opacity": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  10.5,
                  ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.78],
                  13,
                  ["case", ["boolean", ["feature-state", "hover"], false], 1, 0.96],
                ],
              },
            });
          }

          if (!hoverBound) {
            hoverBound = true;
            map.on("mousemove", "trains-hit", (e) => {
              const f = e.features?.[0];
              if (!f) return;
              const tid = f.properties.tripId;
              if (hoveredTripId && hoveredTripId !== tid) {
                try {
                  map.setFeatureState({ source: "trains", id: hoveredTripId }, { hover: false });
                } catch {}
              }
              hoveredTripId = tid;
              try {
                map.setFeatureState({ source: "trains", id: tid }, { hover: true });
              } catch {}
              map.getCanvas().style.cursor = "pointer";
              if (e.originalEvent?.pointerType !== "touch") {
                renderTooltip(f.properties, e.point);
              }
            });

            map.on("mouseleave", "trains-hit", clearHover);
            map.on("movestart", clearHover);
          }

          return true;
        } catch (err) {
          console.error("[trains] ensureSubwayLayers failed:", err);
          return false;
        } finally {
          ensureInflight = null;
        }
      })();

      return ensureInflight;
    }

    async function init(mapInstance) {
      map = mapInstance;
      mapLoaded = true;

      if (btnCopyProto && !copyBound) {
        copyBound = true;
        let copyTimer = 0;
        btnCopyProto.addEventListener("click", async () => {
          if (!lastInspectedJson) return;
          clearTimeout(copyTimer);
          try {
            await navigator.clipboard.writeText(lastInspectedJson);
            btnCopyProto.textContent = "Copied ✓";
          } catch {
            btnCopyProto.textContent = "Failed";
          }
          copyTimer = setTimeout(() => {
            btnCopyProto.textContent = "Copy";
          }, 1500);
        });
      }

      const ok = await ensureSubwayLayers();
      if (ok) {
        applyFilters();
        ensureAnimationLoop();
        poll();
      }
      if (!countdownTimer) countdownTimer = setInterval(updateRefreshBadge, 1000);
    }

    return {
      init,
      ensureSubwayLayers,
      handleMapClick,
      applyFilters,
      poll,
      onPlainEnter,
      onPlainExit,
      onPageShow,
      closeInspector,
      hideTooltip: clearHover,
    };
  };
})();
