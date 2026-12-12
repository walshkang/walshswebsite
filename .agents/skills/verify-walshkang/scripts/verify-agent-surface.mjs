#!/usr/bin/env node
/**
 * Automated verification for Agent & Recruiter static/semantic/API surfaces:
 * 1. Zero-JS HTML DOM order, 4 projects + Reads, JSON-LD (@graph + Person + CreativeWork)
 * 2. llms.txt & robots.txt agent discoverability
 * 3. Resume HTML structure, PDF download asset, and 1-page @media print PDF check (if Chrome exists)
 * 4. /api/trains protobuf feed contract, mta-segments.json curve coverage, and on-demand ?tripId inspect
 *
 * Usage:
 *   node .agents/skills/verify-walshkang/scripts/verify-agent-surface.mjs \
 *     --url http://127.0.0.1:8791 --out /path/to/evidence-dir
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

function parseArgs(argv) {
  const out = { url: "http://127.0.0.1:8791", outDir: "" };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--url" && argv[i + 1]) out.url = argv[++i];
    else if (argv[i] === "--out" && argv[i + 1]) out.outDir = argv[++i];
  }
  out.url = out.url.replace(/\/+$/, "");
  return out;
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function extractJsonLd(html) {
  const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  return matches.map((m) => JSON.parse(m[1]));
}

async function fetchText(url) {
  const res = await fetch(url);
  assert(res.ok, `GET ${url} failed with HTTP ${res.status}`);
  return res.text();
}

async function main() {
  const { url, outDir } = parseArgs(process.argv);
  if (outDir) fs.mkdirSync(outDir, { recursive: true });

  const report = { url, timestamp: new Date().toISOString(), checks: {} };

  // 1. Index zero-JS semantic HTML & JSON-LD
  const indexHtml = await fetchText(`${url}/`);
  const navIdx = indexHtml.indexOf('<header id="hud-nav"');
  const mainIdx = indexHtml.indexOf('<main id="project-drawer"');
  const mapIdx = indexHtml.indexOf('<div id="map"');
  assert(navIdx > 0 && mainIdx > navIdx && mapIdx > mainIdx, "Semantic DOM order violated (nav -> main -> map)");

  for (const id of ["intro-overview", "project-last-mile", "project-gradeline", "project-acerca", "project-harness", "reads-list"]) {
    assert(indexHtml.includes(`id="${id}"`), `Missing section #${id} in index.html`);
  }
  assert(!/walsh\.w\.kang|GTM Engineer/i.test(indexHtml), "Legacy email or role string found in index.html");
  assert(indexHtml.includes("walsh@walshkang.com"), "Canonical email missing from index.html");
  assert(indexHtml.includes('id="btn-text-view"') && indexHtml.includes('id="btn-map-return"'), "Text view navigation IDs missing from index.html");
  assert(indexHtml.includes('src="trains.js"'), "trains.js script tag missing from index.html");

  const indexLd = extractJsonLd(indexHtml);
  assert(indexLd.length === 1 && Array.isArray(indexLd[0]["@graph"]), "index.html missing @graph JSON-LD");
  const person = indexLd[0]["@graph"].find((x) => x["@type"] === "Person");
  const works = indexLd[0]["@graph"].filter((x) => x["@type"] === "CreativeWork");
  assert(person && person.jobTitle === "Strategy & Applied AI" && person.email === "mailto:walsh@walshkang.com", "Invalid Person JSON-LD on index.html");
  assert(works.length === 4, `Expected 4 CreativeWork JSON-LD items, got ${works.length}`);
  report.checks.indexZeroJs = { ok: true, domOffsets: { navIdx, mainIdx, mapIdx }, creativeWorks: works.map((w) => w.name) };

  // 2. llms.txt & robots.txt
  const llms = await fetchText(`${url}/llms.txt`);
  for (const term of ["Strategy & Applied AI", "walsh@walshkang.com", "Last Mile", "GradeLine", "Acerca", "Consulting AI Harness", "resume.html"]) {
    assert(llms.includes(term), `llms.txt missing "${term}"`);
  }
  const robots = await fetchText(`${url}/robots.txt`);
  assert(robots.includes("Allow: /"), "robots.txt missing Allow: /");
  report.checks.agentDiscovery = { ok: true, llmsBytes: llms.length, robots: robots.trim() };

  // 3. Resume zero-JS semantic HTML, PDF asset, and 1-page @media print check
  const resumeHtml = await fetchText(`${url}/resume.html`);
  assert(!/walsh\.w\.kang|GTM Engineer|GPT-o3/i.test(resumeHtml), "Stale text found in resume.html");
  for (const term of ["Deloitte Consulting LLP", "Senior Consultant", "Fiserv", "Julius Education", "Consulting AI Harness", "walsh@walshkang.com"]) {
    assert(resumeHtml.includes(term), `resume.html missing "${term}"`);
  }
  const resumeLd = extractJsonLd(resumeHtml);
  assert(resumeLd.length === 1 && resumeLd[0]["@type"] === "Person", "resume.html missing Person JSON-LD");
  assert(resumeLd[0].worksFor?.name === "Deloitte Consulting LLP", "resume.html JSON-LD worksFor mismatch");

  const pdfRes = await fetch(`${url}/Walsh-Kang-Resume.pdf`);
  assert(pdfRes.ok && (pdfRes.headers.get("content-type") || "").includes("pdf"), "Walsh-Kang-Resume.pdf not served as PDF");
  const pdfBytes = (await pdfRes.arrayBuffer()).byteLength;

  let printPageCount = null;
  let printPdfPath = null;
  const chromeBin = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  if (fs.existsSync(chromeBin) && outDir) {
    printPdfPath = path.join(outDir, "resume-print-preview.pdf");
    execFileSync(
      chromeBin,
      ["--headless", "--disable-gpu", "--no-pdf-header-footer", `--print-to-pdf=${printPdfPath}`, `${url}/resume.html`],
      { stdio: "pipe", timeout: 20000 }
    );
    const pdfBuf = fs.readFileSync(printPdfPath);
    const pages = pdfBuf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) || [];
    printPageCount = pages.length;
    assert(printPageCount === 1, `resume.html @media print spilled onto ${printPageCount} pages (expected 1)`);
  }
  report.checks.resume = { ok: true, pdfBytes, printPageCount, printPdfPath };

  // 4. Static transit files & live /api/trains contract
  const segData = await (await fetch(`${url}/data/mta-segments.json`)).json();
  const tracksData = await (await fetch(`${url}/data/mta-tracks.geojson`)).json();
  assert(Object.keys(segData.stops || {}).length > 400, "mta-segments.json stops missing");
  assert((tracksData.features || []).length > 100, "mta-tracks.geojson features missing");

  const feedsRes = await fetch(`${url}/api/trains?feeds=l,ace,nqrw`);
  assert(feedsRes.ok, `/api/trains?feeds=l,ace,nqrw HTTP ${feedsRes.status}`);
  const feedsJson = await feedsRes.json();
  assert(Array.isArray(feedsJson.trains) && feedsJson.trains.length > 0, "Expected live trains on l,ace,nqrw");

  let segHits = 0;
  let sameStop = 0;
  for (const t of feedsJson.trains) {
    if (t.fromStopId === t.toStopId) { sameStop++; continue; }
    const base = (t.routeId || "").replace(/X$/, "");
    if (
      segData.segments[`${t.routeId}:${t.fromStopId}:${t.toStopId}`] ||
      segData.segments[`${base}:${t.fromStopId}:${t.toStopId}`] ||
      segData.segments[`${t.fromStopId}:${t.toStopId}`]
    ) {
      segHits++;
    }
  }
  const movingCount = feedsJson.trains.length - sameStop;
  const hitRate = movingCount > 0 ? segHits / movingCount : 1;
  assert(hitRate >= 0.9, `Low segment hit rate ${(hitRate * 100).toFixed(1)}%`);

  // Verify 7 train routes endpoint (7 mapped to nyct-v2/gtfs)
  const route7Res = await fetch(`${url}/api/trains?routes=7`);
  assert(route7Res.ok, `/api/trains?routes=7 HTTP ${route7Res.status}`);
  const route7Json = await route7Res.json();
  assert(Array.isArray(route7Json.trains), "/api/trains?routes=7 missing trains array");

  // Verify on-demand single-feed protobuf entity inspection
  const sample = feedsJson.trains[0];
  const inspRes = await fetch(`${url}/api/trains?tripId=${encodeURIComponent(sample.tripId)}&route=${encodeURIComponent(sample.routeId)}`);
  assert(inspRes.ok, `/api/trains inspect HTTP ${inspRes.status}`);
  const inspJson = await inspRes.json();
  assert(Array.isArray(inspJson.entities) && inspJson.entities.length >= 1, "Inspect response missing FeedEntity entries");
  const hasNyct = inspJson.entities.some((e) => e.tripUpdate?.trip?.nyctTripDescriptor || e.vehicle?.trip?.nyctTripDescriptor);
  assert(hasNyct, "Inspect response missing decoded nyctTripDescriptor");

  report.checks.transitApi = {
    ok: true,
    liveCount: feedsJson.trains.length,
    segmentHits: segHits,
    sameStopCount: sameStop,
    hitRatePct: Number((hitRate * 100).toFixed(1)),
    route7Count: route7Json.trains.length,
    sampleInspect: {
      feed: inspJson.feed,
      tripId: inspJson.tripId,
      route: inspJson.route,
      entityCount: inspJson.entities.length,
    },
  };

  if (outDir) {
    fs.writeFileSync(path.join(outDir, "agent-surface-report.json"), JSON.stringify(report, null, 2));
  }
  console.log(JSON.stringify({ ok: true, report }, null, 2));
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: err.message }, null, 2));
  process.exit(1);
});
