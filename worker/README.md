# Demand-Driven Live MTA GTFS-RT Edge Proxy (`/api/trains`)

Zero-dependency Cloudflare Worker decoding all 9 keyless NYC Subway GTFS-Realtime feeds (`123456`, `ace`, `bdfm`, `g`, `jz`, `l`, `nqrw`, `7`, `si`) on demand via `?feeds=l,ace,nqrw` or `?feeds=all`.

## Deploy
```bash
cd worker
npx wrangler deploy
```

## Wiring to `www.walshkang.com`
1. **Same-origin route (if DNS is on Cloudflare):** Route `www.walshkang.com/api/trains*` to `walshkang-mta-trains`.
2. **Cross-origin `workers.dev` URL (if keeping GitHub Pages DNS directly):** Set `window.MTA_TRAINS_ENDPOINT = "https://walshkang-mta-trains.<your-subdomain>.workers.dev/api/trains";` in `index.html`, or test live via `?trains_api=https://...`.
