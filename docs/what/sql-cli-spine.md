# SQL + CLI spine (Wave 002)

Wave track: `wave-002-sql-cli-core` · ADR: [0005](../adr/0005-wave-contract.md)

This document maps the zero-dependency execution spine delivered in Wave 002.
Charter tooling, gates, and lifecycle completion belong to later waves.

## Data layer

| File | Responsibility |
| ---- | ---------------- |
| `sql/schema.sqlite.sql` | Canonical DDL: `todos`, `todo_deps`, `transitions`, `ready` view |
| `sql/schema.postgres.sql` | Postgres-compatible DDL (same semantics) |
| `src/db/sqlite.js` | Open/query/close via `node:sqlite` |
| `src/db/postgres.js` | Optional Postgres backend |

State file: `.whw/state.db` (derived from `planning/*.todos.sql` via `whw sync`).

## Planning loop

| File | CLI command |
| ---- | ----------- |
| `src/planning/seed.js` | `whw sync` |
| `src/planning/queue.js` | `whw queue` |
| `src/planning/transitions.js` | `whw claim`, `whw done`, `whw block`, `whw cancel`, `whw note` |
| `src/planning/report.js` | `whw status` |

## Runtime shell

| File | Responsibility |
| ---- | ---------------- |
| `bin/whw.js` | Shebang entry; Node ≥ 22.13 |
| `src/cli.js` | Argument dispatch to command modules |
| `src/config.js` | Config merge (flags, env, `.whw/config.json`) |
| `src/log.js` | Structured log with secret redaction |
| `src/util.js` | Paths, file helpers, project root discovery |

## Smoke path (manual or `tests/e2e/wave002-sql-cli-smoke.test.js`)

```bash
node ./bin/whw.js sync wave-002-sql-cli-core
node ./bin/whw.js queue --track wave-002-sql-cli-core
node ./bin/whw.js claim wave002-A --actor agent
node ./bin/whw.js done wave002-A --evidence "scope reviewed"
node ./bin/whw.js status wave-002-sql-cli-core
```

## Related reference

- Schema columns: [schema.md](schema.md)
- Full CLI surface: [cli.md](cli.md)
- Wave contract: [waves.md](../how/waves.md)