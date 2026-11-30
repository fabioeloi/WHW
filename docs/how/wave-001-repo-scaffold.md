# Wave 001 — repo-scaffold (plan)

Track: `wave-001-repo-scaffold` · ADR: [0001](../adr/0001-name-scope.md) · Refs:
`wave001-A` … `wave001-E`

This note is the **A** artifact: scope, branch map, and verification contract
before hygiene and tests land in B–C.

## Why

Adopters and agents need a predictable OSS root: license, community files,
manifest, and WHW config before any CLI or SQL work ships.

## Scope (B)

| Area | Paths |
| ---- | ----- |
| License & attribution | `LICENSE`, `ACKNOWLEDGMENTS.md` |
| Community | `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md` |
| Identity & onboarding | `README.md`, `README.pt-BR.md`, `WHY.md`, `AGENTS.md` |
| Tooling | `package.json` (zero runtime deps, Node ≥ 22.13), `whw.config.json`, `.editorconfig`, `.gitignore` |
| Default branch | `main` |

Machine-readable checklist: [`planning/wave-001-repo-scaffold.hygiene.json`](../../planning/wave-001-repo-scaffold.hygiene.json).

## Branch map (one letter per PR)

| Letter | Branch (convention) | Deliverable |
| ------ | ------------------- | ----------- |
| A | `docs/wave-001-repo-scaffold-a` | This plan + hygiene manifest + seed review |
| B | `docs/wave-001-repo-scaffold-b` | `docs/what/repo-root-hygiene.md` (human contract) |
| C | `test/wave-001-repo-scaffold-c` | `tests/unit/repo-scaffold-hygiene.test.js` + green gates |
| D | `docs/wave-001-repo-scaffold-d` | ADR 0001 addendum evidence refresh |
| E | `docs/wave-001-repo-scaffold-e` | Close runbook; operator runs `whw close wave-001-repo-scaffold` |

Cloud agents may use `cursor/<slug>-0dd3` branches; keep one letter per PR.

## Commands (operator)

```bash
node ./bin/whw.js sync wave-001-repo-scaffold
node ./bin/whw.js queue
node ./bin/whw.js claim wave001-A
# after each letter merges and gates are green:
node ./bin/whw.js done wave001-A --evidence "docs/how/wave-001-repo-scaffold.md; planning/wave-001-repo-scaffold.hygiene.json"
node ./bin/whw.js gate run --tier pr
```

Close (E only, after A–D are `done` in SQL state):

```bash
node ./bin/whw.js close wave-001-repo-scaffold
```

## Out of scope

- Application code under `src/` (wave 002+).
- Adoption tutorial repos (`wave new first-change`); see `examples/hello-wave/`.

## Evidence (A)

- Seed: `planning/wave-001-repo-scaffold.todos.sql`
- Plan: this file
- Manifest: `planning/wave-001-repo-scaffold.hygiene.json`