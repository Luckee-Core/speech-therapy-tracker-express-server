# OSS quickstart (web + Express)

Run the **Speech Therapy Tracker** pair locally. Express binds to loopback only. Data lives in **Postgres**, owned by the separate storage server.

| Repo | URL |
|------|-----|
| Web | https://github.com/Luckee-Core/speech-therapy-tracker-web |
| Express | https://github.com/Luckee-Core/speech-therapy-tracker-express-server |

**Wire contract:** [`docs/oss/wire-contract.md`](./oss/wire-contract.md) (ports, env, routes, JSON envelopes).

---

## 1. Storage + Postgres

Clone [speech-therapy-tracker-storage-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-storage-express-server) and follow its README:

```bash
createdb speech_therapy_tracker
cp .env.example .env    # DATABASE_URL=…/speech_therapy_tracker, STORAGE_DISPATCHER_SECRET=<any long random string>
npm install && npm run db:apply-migrations && npm run dev   # http://127.0.0.1:3080
```

This database is separate from My Health's `my_health`.

---

## 2. Express API

```bash
cd speech-therapy-tracker-express-server
cp .env.example .env
# PORT=3011
# CANONICAL_DATA_ACCESS_MODE=direct
# STORAGE_URL=http://127.0.0.1:3080
# STORAGE_SECRET=<storage's STORAGE_DISPATCHER_SECRET>
# ANTHROPIC_API_KEY=   # optional, photo import only

npm install
npm run dev
```

Default listen: **http://127.0.0.1:3011** (not `0.0.0.0`).

```bash
curl http://127.0.0.1:3011/api/health
# → { "success": true, "data": { "status": "ok", "message": "...", "timestamp": "...", "environment": "..." } }
```

---

## 3. Web app

```bash
cd speech-therapy-tracker-web
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://127.0.0.1:3011

npm install
npm run dev
```

Open [http://127.0.0.1:3010](http://127.0.0.1:3010) → landing at `/`, dashboard at `/dashboard`, tube feed at `/tube-feed`, exercises at `/speech-therapy`, ice cubes at `/speech-therapy-consumption`, docs at `/docs`.

---

## 4. Smoke test

1. Express health returns `{ "success": true, "data": { "status": "ok", ... } }`
2. Web landing loads at `/`; dashboard loads at `/dashboard`
3. Open [http://127.0.0.1:3010/docs/api](http://127.0.0.1:3010/docs/api) — static API reference
4. Add a formula or exercise without setting Anthropic
5. Photo import fails gracefully when `ANTHROPIC_API_KEY` is unset

---

## Environment reference

See [`docs/oss/wire-contract.md`](./oss/wire-contract.md). Keep `STORAGE_SECRET`, `DISPATCHER_GATE_SECRET` and `ANTHROPIC_API_KEY` on the server only.
