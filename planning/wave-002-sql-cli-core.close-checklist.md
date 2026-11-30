# Wave 002 E — close checklist (`sql-cli-core`)

Run only after PRs A–D merge and each letter is marked `done` with evidence.

## Preconditions

- [ ] `wave002-A` … `wave002-D` status `done` in SQL (or will be set by `.done.sql` only for refs not already done — never downgrade).
- [ ] `docs/adr/0005-wave-contract.md` contains `## Addendum Wave 002` with test/gate evidence.
- [ ] `docs/plan.md` wave 002 section matches reality.
- [ ] `npm test` green on `main`.

## Close command

```bash
node ./bin/whw.js sync wave-002-sql-cli-core
node ./bin/whw.js gate run --tier pr
node ./bin/whw.js close wave-002-sql-cli-core
node ./bin/whw.js status wave-002-sql-cli-core
```

## Expected

1. `planning/wave-002-sql-cli-core.done.sql` marks `wave002-*` refs `done` where not already terminal.
2. Sync gates GO: `planning-coverage`, `adr-link`, `wave-sync`, `readme-sync`.
3. `wave002-E` transitions to `done` with audited evidence.
4. Checkpoints under `.whw/checkpoints/` updated (commit if your workflow stores them).

## Do not

- Hand-edit `.whw/state.db`.
- Run `close` while A–D are still `pending` on the integrating branch.
- Merge wave 002 E before prior letters (E is terminal).