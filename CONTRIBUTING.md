# Contributing to Speech Therapy Tracker (Express)

Thank you for contributing to the Speech Therapy Tracker open-source pair.

## Repositories

| Repo | Role |
|------|------|
| [speech-therapy-tracker-web](https://github.com/Luckee-Core/speech-therapy-tracker-web) | Next.js dashboard, tube feed, exercises, ice cubes, and `/docs` |
| [speech-therapy-tracker-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-express-server) | Express API for those screens (no database) |
| [speech-therapy-tracker-storage-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-storage-express-server) | Owns Postgres `speech_therapy_tracker`: schema, CRUD, transactions |

See the [wire contract](./docs/oss/wire-contract.md) before changing routes or JSON envelopes.

## Before you code

1. Read [.cursor/architecture/README.md](./.cursor/architecture/README.md).
2. Read [.cursor/rules/AGENTS.md](./.cursor/rules/AGENTS.md).
3. SQL lives in the storage repo. Here, `src/data/{table}/` holds same-name wrappers that call storage; types go in `src/model/`, HTTP/business logic in `src/services/`. A new operation is added to storage first.

## Development setup

```bash
# start the storage repo first (see its README), then:
cp .env.example .env   # CANONICAL_DATA_ACCESS_MODE=direct, STORAGE_URL, STORAGE_SECRET
npm install
npm run dev
```

The process binds to **`127.0.0.1:3011`**. Photo import needs `ANTHROPIC_API_KEY`; the rest of the API works without it.

## Pull requests

- Keep PRs focused.
- Run `npm run build` before opening a PR.
- Keep `ANTHROPIC_API_KEY`, `STORAGE_SECRET` and `DISPATCHER_GATE_SECRET` server-only.
- Do not commit secrets or `.env` files.

## Questions

Open a GitHub issue for bugs or feature discussion.
