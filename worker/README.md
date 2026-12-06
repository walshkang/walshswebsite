# Live MTA GTFS-RT Edge Worker (`/api/trains`)

Zero-`eval` Cloudflare Worker (using compiled static `protobufjs/minimal` in `worker/lib/nyct-proto.js`) decoding all MTA `nyct-v2` NYC Subway GTFS-Realtime feeds alongside static assets staged into `_site/`.

## Endpoints
- `GET /api/trains?feeds=l,ace,nqrw` (or `feeds=all`) — returns compact live train telemetry (`depTime`, `arrTime`, `fromStopId`, `toStopId`, `trainId`, `track`, `direction`, `currentStatus`).
- `GET /api/trains?routes=A,B,D,2,3,4,5,N,Q,L,G,7` — fetches only the required feeds (`7` mapped directly to `nyct-v2/gtfs`) and filters to requested routes.
- `GET /api/trains?tripId=...&route=...` — fetches and decodes only the single feed for `route` and returns the full normalized `FeedEntity` protobuf JSON (including `nyctTripDescriptor` and `nyctStopTimeUpdate`) for click inspection.

## Local Dev & Deploy
```bash
npm run stage
npx wrangler dev
```
Deploy to preview (`*.workers.dev`):
```bash
npm run deploy
```
