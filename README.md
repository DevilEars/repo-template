# repo-template

Private starter for DevilEars TypeScript apps. Use this repository as a
GitHub template, then rename the package and replace `src/`.

## Requirements

Node 24 (see `.nvmrc`). `engines` allows Node `>=24`. New repos stay on 24
unless you pick another version.

## Setup

```bash
cp .env.example .env   # if the app needs env
npm ci
npm run typecheck
npm test
git config core.hooksPath .githooks   # strips AI attribution lines from commits
```

## Commit messages

No AI attribution in commits or pull requests: no "Co-Authored-By: Claude",
no "Claude-Session:" links, no "Generated with Claude Code". `CLAUDE.md` states
the rule for assistants and `.githooks/commit-msg` removes any such line.

## Licence

MIT, copyright De Villiers Neethling. Keep this licence on repos created
from the template unless you choose a different one.

## CI

Pushes to the default branch and pull requests run:

- `audit` — `npm audit --audit-level=high` (devDependencies included)
- `ci` — typecheck and tests
- `gitleaks` — secret scan that does not need GitHub Advanced Security

High or critical advisories fail the build. Do not use `npm audit fix --force`.
Upgrade the offending package on its own branch and review breaking changes.

This repository is private, so **public repos cannot call its reusable
workflows**. Copy `.github/workflows/ci.yml` and
`.github/workflows/gitleaks.yml` into those repos. Private DevilEars repos
may copy the same files, or call `npm-audit.yml` and `node-ci.yml` at tag
`v1` if Actions access on this repo allows it.

Existing repos should receive the workflows and missing files in a PR, not
be recreated from this template.

After CI is green, the default branch should require the `audit` and `ci`
checks and require changes to go through a pull request.
