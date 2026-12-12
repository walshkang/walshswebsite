#!/usr/bin/env node
/**
 * Read-only health check for a running verify-walshkang instance.
 * Confirms staged assets exist, HTTP routes respond as expected,
 * and excluded repo files are NOT exposed by Workers Static Assets.
 *
 * Usage: node .agents/skills/verify-walshkang/scripts/doctor.mjs --url http://127.0.0.1:8791
 */
import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const out = { url: "http://127.0.0.1:8791" };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--url" && argv[i + 1]) out.url = argv[++i];
  }
  out.url = out.url.replace(/\/+$/, "");
  return out;
}

async function checkStatus(baseUrl, reqPath, expectedStatuses, followRedirects = false) {
  const res = await fetch(`${baseUrl}${reqPath}`, { redirect: followRedirects ? "follow" : "manual" });
  const ok = expectedStatuses.includes(res.status);
  return {
    path: reqPath,
    status: res.status,
    finalPath: res.redirected ? new URL(res.url).pathname : undefined,
    expected: expectedStatuses,
    ok,
  };
}

async function main() {
  const { url } = parseArgs(process.argv);
  const root = process.cwd();
  const requiredStaged = [
    "_site/index.html",
    "_site/resume.html",
    "_site/trains.js",
    "_site/llms.txt",
    "_site/robots.txt",
    "_site/Walsh-Kang-Resume.pdf",
    "_site/data/mta-tracks.geojson",
    "_site/data/mta-segments.json",
    "_site/data/subway-stops.json",
  ];

  const missingFiles = requiredStaged.filter((rel) => !fs.existsSync(path.join(root, rel)));
  if (missingFiles.length) {
    console.error(JSON.stringify({ ok: false, stage: "staged_files", missingFiles }, null, 2));
    process.exit(1);
  }

  const publicPaths = [
    ["/", [200]],
    ["/index.html", [200]],
    ["/resume", [200]],
    ["/resume.html", [200]],
    ["/trains.js", [200]],
    ["/llms.txt", [200]],
    ["/robots.txt", [200]],
    ["/Walsh-Kang-Resume.pdf", [200]],
    ["/data/mta-tracks.geojson", [200]],
    ["/data/mta-segments.json", [200]],
    ["/data/subway-stops.json", [200]],
  ];

  const blockedPaths = [
    ["/engine.bin", [404]],
    ["/package.json", [404]],
    ["/worker/index.js", [404]],
    ["/legacy/HeroPM.tsx", [404]],
  ];

  const checks = [];
  for (const [p, expected] of publicPaths) {
    try {
      checks.push(await checkStatus(url, p, expected, false));
    } catch (err) {
      checks.push({ path: p, status: 0, expected, ok: false, error: err.message });
    }
  }
  for (const [p, expected] of blockedPaths) {
    try {
      checks.push(await checkStatus(url, p, expected, false));
    } catch (err) {
      checks.push({ path: p, status: 0, expected, ok: false, error: err.message });
    }
  }

  // Verify live Worker /api/trains responds JSON (not HTML 404 fallback)
  let apiCheck = { path: "/api/trains?feeds=l", ok: false };
  try {
    const res = await fetch(`${url}/api/trains?feeds=l`, { headers: { Accept: "application/json" } });
    const ct = res.headers.get("content-type") || "";
    const body = ct.includes("application/json") ? await res.json() : null;
    apiCheck = {
      path: "/api/trains?feeds=l",
      status: res.status,
      contentType: ct,
      count: Array.isArray(body?.trains) ? body.trains.length : 0,
      ok: res.status === 200 && ct.includes("application/json") && Array.isArray(body?.trains),
    };
  } catch (err) {
    apiCheck = { path: "/api/trains?feeds=l", ok: false, error: err.message };
  }

  const allOk = checks.every((c) => c.ok) && apiCheck.ok;
  console.log(JSON.stringify({ ok: allOk, url, checks, apiCheck }, null, 2));
  process.exit(allOk ? 0 : 1);
}

main().catch((err) => {
  console.error(JSON.stringify({ ok: false, error: err.message }, null, 2));
  process.exit(1);
});
