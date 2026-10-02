# ADR 017: Physical therapy tracking

## Status

Accepted — 2026-09-29

## Context

Speech homework is a daily completion count (`timed_attempts` or `sets_reps`) on `therapy_exercises` / `therapy_exercise_logs`. Physical therapy needs a catalog of exercises and a log of each set’s reps and weight. Those sets are not a single daily counter, so they do not belong on the speech log table.

## Decision

### Tables

- `physical_therapy_exercises` — catalog (`name`, optional `notes`, `is_active`, `sort_order`)
- `physical_therapy_sets` — one row per set (`exercise_id`, `log_date`, `set_number`, `reps`, `weight`)

`set_number` is assigned on create as the next number for that exercise and date. Weight is pounds, stored as a non-negative number. Reps are a non-negative integer. Deleting an exercise cascades its sets.

### Endpoints

- `GET/POST/PATCH/DELETE /api/data/physical-therapy-exercises`
- `GET /api/data/physical-therapy-sets`
- `POST /api/data/physical-therapy-sets` — body `{ exercise_id, log_date, reps, weight }`; server assigns `set_number`
- `PATCH /api/data/physical-therapy-sets/:id` — `{ reps, weight }`
- `DELETE /api/data/physical-therapy-sets/:id`

## Consequences

- Speech therapy tables and routes stay unchanged.
- The web app logs today’s sets on the Physical therapy page and keeps the exercise catalog there.
