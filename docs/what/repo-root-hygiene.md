# Repo root hygiene (Wave 001)

WHW repos expose a fixed set of root files so `doctor`, gates, and adopters
can assume the same layout. ADR [0001](../adr/0001-name-scope.md) records the
scope decision; the machine checklist lives in
[`planning/wave-001-repo-scaffold.hygiene.json`](../../planning/wave-001-repo-scaffold.hygiene.json).

## Required files

| File | Role |
| ---- | ---- |
| `LICENSE` | MIT license text |
| `README.md` | English onboarding |
| `README.pt-BR.md` | Portuguese onboarding |
| `ACKNOWLEDGMENTS.md` | Inspiration credit without affiliation claims |
| `CHANGELOG.md` | Keep a Changelog format |
| `CODE_OF_CONDUCT.md` | Community expectations |
| `CONTRIBUTING.md` | How to propose changes |
| `SECURITY.md` | Vulnerability reporting |
| `WHY.md` | Product purpose |
| `AGENTS.md` | Canonical agent instructions |
| `package.json` | Name, version, `engines`, zero runtime deps |
| `whw.config.json` | Project paths and gate tiers |
| `.editorconfig` | Shared editor defaults |
| `.gitignore` | Ignore build/state artifacts |

## Package rules

- `license` field: `MIT`
- `engines.node`: `>=22.13.0`
- No runtime `dependencies` (only `devDependencies` if ever needed for maint — WHW itself has none)

## Default branch

Use `main` for new repositories. Historical `master` renames are recorded in ADR
0001; no automated rename in this wave.

## Verification

Letter **C** adds `tests/unit/repo-scaffold-hygiene.test.js`, which reads the
hygiene manifest and asserts the tree on disk. Run:

```bash
node --test tests/unit/repo-scaffold-hygiene.test.js
node ./bin/whw.js gate run --tier pr
```