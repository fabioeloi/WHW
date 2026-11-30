# ADR 0005 — Wave contract A–E and program charters

- **Status:** Accepted
- **Date:** 2026-09-10
- **Wave:** 002
- **Related:** [0006](0006-gate-tiers.md), `docs/how/waves.md`, `docs/how/programs.md`

## Context

Agents need a rhythm small enough to review and strict enough to trust:
planning, building, verifying, deciding, and closing must be distinguishable
events with artifacts — and multi-wave efforts need bounded scope.

## Decision

| Rule | Detail |
| ---- | ------ |
| Wave = A–E | **A** plan/seed → **B** implement → **C** verify → **D** ADR addendum → **E** canonical close; one letter per PR; done only when E merges |
| Seed chain | `todo_deps` A→B→C→D→E; letters unlock in order |
| Programs | Chartered by ADR: outcome, exclusions, wave map, close criteria; first wave doc-first, last wave closes |
| Boundary | No wave past a program's range without a new charter ADR (enforced by `program-inventory`) |
| Traceability | No todo without a wave, no wave without an ADR, no ADR without a WHY |

### Options considered

| Option | Upside | Downside |
| ------ | ------ | -------- |
| Free-form tasks | Flexible | Unreviewable scope; "done" undefined |
| Sprints (time-boxed) | Familiar | Time boxes lie for agents; artifacts still undefined |
| A–E waves + charters (chosen) | Artifact per letter; scope needs decisions | Ceremony overhead for trivial fixes (mitigated: solo flow = atomic commits per letter) |

## Consequences

### Positive

- Reviews, handoffs, and metrics share one vocabulary (letters, waves, programs).
- Scope creep becomes a visible, decidable event.

### Negative / trade-offs

- One-line fixes carry five-letter ceremony — acceptable; letters can be small,
  but they must exist to keep the audit trail uniform.

## References

- `src/scaffold/wave.js`, `src/scaffold/program.js`, `src/close.js`

## Addendum Wave 002 — sql-cli-core

**Decision:** Ship the zero-dependency SQL + CLI spine as the execution source of
truth before charter scaffolds and gate runners (wave 003+).

**Delivered**

| Area | Artifacts |
| ---- | --------- |
| Schema | `sql/schema.sqlite.sql`, `sql/schema.postgres.sql`, `ready` view |
| CLI | `bin/whw.js`, `src/cli.js`, `src/config.js`, `src/log.js` |
| DB | `src/db/sqlite.js` (`node:sqlite`) |
| Planning | `src/planning/seed.js`, `queue.js`, `transitions.js`, `report.js` |

**Evidence (wave 002 PR series)**

| Letter | Proof |
| ------ | ----- |
| A | `planning/wave-002-sql-cli-core.scope.md` + seed notes |
| B | `docs/what/sql-cli-spine.md` (module map) |
| C | `tests/e2e/wave002-sql-cli-smoke.test.js`; `npm test`; `whw gate run --tier pr` |
| D | This addendum refresh |
| E | `planning/wave-002-sql-cli-core.close-checklist.md` + `whw close wave-002-sql-cli-core` after merge |

**Options considered at delivery**

| Option | Why not |
| ------ | ------- |
| External ORM | Violates zero-dep runtime; SQL files stay reviewable |
| Hand-edited `state.db` | Breaks audit trail; seeds + transitions only |

**Follow-ups:** None for wave 002 scope; lifecycle completion (`whw close` hard asserts) ships in wave 004.
