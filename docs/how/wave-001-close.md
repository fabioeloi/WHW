# Wave 001 — close runbook (letter E)

Track: `wave-001-repo-scaffold` · Ref: `wave001-E`

Letter **E** is operator-driven: merge A–D, record each `whw done`, then run
canonical close. Do not apply `planning/wave-001-repo-scaffold.done.sql` by hand.

## Preconditions

| Check | Command / artifact |
| ----- | ------------------ |
| A–D `done` in SQL state | `node ./bin/whw.js queue` (only `wave001-E` ready) |
| ADR addendum present | `docs/adr/0001-name-scope.md` § Addendum Wave 001 |
| Sync gates green | `node ./bin/whw.js gate run --tier pr` |
| Tests green | `npm test` |

## Steps

```bash
node ./bin/whw.js sync wave-001-repo-scaffold
node ./bin/whw.js claim wave001-E
node ./bin/whw.js gate run --tier pr
node ./bin/whw.js close wave-001-repo-scaffold
node ./bin/whw.js done wave001-E --evidence "whw close wave-001-repo-scaffold; npm test; gate run --tier pr"
node ./bin/whw.js status --track wave-001-repo-scaffold
```

`close` applies `planning/wave-001-repo-scaffold.done.sql`, marks remaining
`wave001-*` refs `done`, and re-runs sync-tier gates.

## After close

Confirm `docs/plan.md` still shows Wave 001 **done** and checkpoints under
`.whw/checkpoints/wave-sync/` remain GO for `wave-001-repo-scaffold`.

## Related

- Plan: [`wave-001-repo-scaffold.md`](wave-001-repo-scaffold.md)
- Seed: `planning/wave-001-repo-scaffold.todos.sql`
- Done hook: `planning/wave-001-repo-scaffold.done.sql`