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
the rule for assistants, `.githooks/commit-msg` removes any such line locally,
and the `attribution` workflow cleans pull request descriptions and blocks
commits that still carry them.

## Licence

MIT, copyright De Villiers Neethling. Keep this licence on repos created
from the template unless you choose a different one.

## CI

Pushes to the default branch and pull requests run:

- `audit` — `npm audit --audit-level=high` (devDependencies included)
- `ci` — typecheck and tests
- `gitleaks` — secret scan that does not need GitHub Advanced Security
- `attribution` — strips AI attribution footers from pull request descriptions
  and fails if a commit message carries Claude co-author, Claude-Session or
  "Generated with Claude Code" lines

High or critical advisories fail the build. Do not use `npm audit fix --force`.
Upgrade the offending package on its own branch and review breaking changes.

This repository is private, so **public repos cannot call its reusable
workflows**. Copy `.github/workflows/ci.yml`,
`.github/workflows/gitleaks.yml` and `.github/workflows/attribution.yml` (with
`.github/scripts/ai_attribution.py` and `.githooks/commit-msg`) into those repos. Private DevilEars repos
may copy the same files, or call `npm-audit.yml` and `node-ci.yml` at tag
`v1` if Actions access on this repo allows it.

Existing repos should receive the workflows and missing files in a PR, not
be recreated from this template.

After CI is green, the default branch should require the `audit`, `ci` and
`attribution` checks and require changes to go through a pull request. Set
merge messages to the pull request title only (see `REPO-SETUP.md`), so a
pull request description never ends up in a commit.
