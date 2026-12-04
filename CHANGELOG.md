# Changelog

## Unreleased (storage split) — 2026-12-03

- **Breaking:** the API no longer talks to Postgres. Run [speech-therapy-tracker-storage-express-server](https://github.com/Luckee-Core/speech-therapy-tracker-storage-express-server) and point this API at it (`STORAGE_URL` + `STORAGE_SECRET`, or the main gateway). `DATABASE_URL`, `migrations/setup.sql` and the `pg` dependency are gone.
- Photo-import commit is one storage transaction (`commitTherapyExerciseImport`).
- Four GET routes (therapy exercises, exercise logs, feed logs, feed formulas) are exposed read-only through the gateway for My Health's dashboard.

## 0.1.0 — 2026-09-23

Initial open-source release.

- Local Express API on `127.0.0.1:3011` for speech exercises, ice-cube counts, and peg-tube feed logs
- Postgres via `DATABASE_URL` and `migrations/setup.sql`
- Optional Anthropic vision for homework photo import
- MIT license, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, OSS quickstart, and CI workflow
