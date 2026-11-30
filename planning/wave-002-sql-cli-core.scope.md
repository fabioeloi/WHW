# Wave 002 — sql-cli-core (Plan A)

ADR: [`docs/adr/0005-wave-contract.md`](../docs/adr/0005-wave-contract.md)

Track: `wave-002-sql-cli-core` · Refs: `wave002-A` … `wave002-E`

## Outcome

Queryable execution state in SQLite (optional Postgres adapter), a zero-dependency
CLI dispatcher, and the planning loop commands (`sync`, `queue`, `claim`, `done`,
`status`) so humans and agents share one source of truth.

## 5W2H

| # | What | How | Why | Where | When | Who | How much |
| --- | ---- | --- | --- | ----- | ---- | --- | -------- |
| A | Schema + CLI design | todos/deps/transitions/ready view; command surface map | Reviews need queryable state | `sql/`, `src/`, `bin/` | 002-A | solo | This document + seeds |
| B | Implement core | schemas, cli/config/log/db/planning/report | Spine before charter tooling | same | 002-B | solo | Baseline on `main`; spine doc in B |
| C | Verify | smoke sync→queue→claim→done; `npm test`; `whw gate run --tier pr` | Loop must hold | `tests/` | 002-C | solo | Dedicated wave-002 smoke |
| D | Decide | `## Addendum Wave 002` in ADR 0005 | Record what shipped | `docs/adr/0005-wave-contract.md` | 002-D | solo | Addendum refresh |
| E | Close | `whw close wave-002-sql-cli-core` after A–D terminal | Terminal wave state | `planning/*.done.sql` | 002-E | solo | Checklist only until merge |

## Schema

| Artifact | Role |
| -------- | ---- |
| `sql/schema.sqlite.sql` | Default backend: `todos`, `todo_deps`, `transitions`, `ready` view |
| `sql/schema.postgres.sql` | Optional adapter; same semantics |

Columns and invariants: [`docs/what/schema.md`](../docs/what/schema.md).

## CLI spine (wave 002 scope)

| Area | Module / entry |
| ---- | ---------------- |
| Entry | `bin/whw.js` → `src/cli.js` |
| Config | `src/config.js` (precedence: flags → env → file) |
| Logging | `src/log.js` (redacting) |
| DB | `src/db/sqlite.js` (+ postgres adapter when configured) |
| Seeds | `src/planning/seed.js` |
| Queue | `src/planning/queue.js` |
| Transitions | `src/planning/transitions.js` |
| Report | `src/planning/report.js` (`status`) |

Out of scope for 002 (later waves): scaffolds, gates runner, `close`, `evaluate`, `run`.

## Acceptance (letters B–C)

1. `whw sync wave-002-sql-cli-core` applies five refs with A→B→C→D→E deps.
2. `whw queue --track wave-002-sql-cli-core` shows only `wave002-A` until A is `done`.
3. `claim` / `done` enforce evidence and illegal-edge rejection (covered by unit tests).
4. `npm test` green including wave-002 smoke.
5. `whw gate run --tier pr` GO on the integrating branch.

## Dependencies

| Dependency | Impact |
| ---------- | ------ |
| Wave 001 (repo scaffold) | Hygiene and root layout; does not block sql-cli design. B may land in parallel once root parses. |
| ADR 0005 | Charter for A–E letters. |

## Branches (this execution)

| Letter | Branch |
| ------ | ------ |
| A | `wave002/a-sql-cli-core-ed4e` |
| B | `wave002/b-sql-cli-core-ed4e` |
| C | `wave002/c-sql-cli-core-ed4e` |
| D | `wave002/d-sql-cli-core-ed4e` |
| E | `wave002/e-sql-cli-core-ed4e` |