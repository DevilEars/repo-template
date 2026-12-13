# repo-template

Private starter for DevilEars TypeScript apps. Use this repository as a
GitHub template, then rename the package and replace `src/`.

## Requirements

Node 26, the latest LTS (see `.nvmrc`). `engines` allows Node `>=26`. Repos move to
each new LTS when it comes out (see `AGENTS.md`).

## Setup

```bash
cp .env.example .env   # if the app needs env
npm ci
npm run typecheck
npm test
```

## Licence

MIT, copyright De Villiers Neethling. Keep this licence on repos created
from the template unless you choose a different one.

## Agent rules

`AGENTS.md` holds the coding standards every AI coding agent follows in repos
made from this template; `CLAUDE.md` only points Claude Code at it. Put
repo-specific rules at the end of `AGENTS.md`, not in a second file.

Enable the hooks once in every clone, yours and any agent's:
`git config core.hooksPath .githooks`. `commit-msg` removes AI attribution lines
from commit messages; `pre-commit` refuses a commit whose author or committer is
an AI tool. Agents must also set the owner's `user.name` and `user.email`.

## CI

Pushes to the default branch and pull requests run:

- `audit` — `npm audit --audit-level=high` (devDependencies included)
- `ci` — typecheck and tests
- `gitleaks` — secret scan that does not need GitHub Advanced Security
- `no-attribution` — removes AI attribution footers from the pull request
  description and warns when it does, then fails if a new commit message carries
  AI attribution, a new commit's author or committer is an AI tool, or the
  description could not be cleaned (see `AGENTS.md`)

Every Monday morning `stay-current` runs `scripts/check-current.mjs`, which compares
`.nvmrc`, any `java-version` in the workflows and any `expo` dependency with the latest
Node LTS, Java LTS and stable Expo SDK. When one is behind and the newer release is at
least two weeks old, it opens one issue (label `stay-current`). It never changes code.
Run it by hand with `node scripts/check-current.mjs`.

High or critical advisories fail the build. Do not use `npm audit fix --force`.
Upgrade the offending package on its own branch and review breaking changes.

This repository is private, so **public repos cannot call its reusable
workflows**. Copy `.github/workflows/ci.yml`,
`.github/workflows/gitleaks.yml`, `.github/workflows/no-attribution.yml` and
`.github/workflows/stay-current.yml` (with `.githooks/commit-msg`,
`.githooks/pre-commit` and `scripts/check-current.mjs`) into those repos. Private DevilEars repos
may copy the same files, or call `npm-audit.yml` and `node-ci.yml` at tag
`v1` if Actions access on this repo allows it.

Existing repos should receive the workflows and missing files in a PR, not
be recreated from this template.

After CI is green, the default branch should require the `audit`, `ci` and
`no-attribution` checks and require changes to go through a pull request.
