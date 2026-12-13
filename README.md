<p align="center">
  <img src="docs/banner.jpg" alt="repo-template banner" width="800">
</p>

<p align="center">
  <a href="https://github.com/DevilEars/repo-template/actions/workflows/ci.yml"><img src="https://github.com/DevilEars/repo-template/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/node-26-green.svg" alt="Node 26">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="MIT License"></a>
  <a href="https://github.com/DevilEars/repo-template/stargazers"><img src="https://img.shields.io/github/stars/DevilEars/repo-template?style=social" alt="Stars"></a>
</p>

# repo-template

Private starter for DevilEars TypeScript apps. Use as a GitHub template, then rename the package and replace `src/`.

Hooks and checks block AI attribution and AI commit identities. CI runs typecheck, tests, audit, secret scan, and an attribution gate.

## Quickstart

On GitHub, click **Use this template**. Then:

```bash
git config core.hooksPath .githooks
git config user.name "Your Name"
git config user.email "your-id+username@users.noreply.github.com"
cp .env.example .env   # if the app needs env
npm ci
npm run typecheck
npm test
```

## What you get

- Node 26 (latest LTS, pinned in `.nvmrc`; engines `>=26`).
- Typecheck and Vitest.
- `commit-msg` hook strips AI attribution lines.
- `pre-commit` hook refuses AI author or committer.
- CI: audit, typecheck+tests, gitleaks, no-attribution check.
- Weekly stay-current job that opens an issue when Node/Java/Expo fall behind.

## Requirements

Node 26 (see `.nvmrc`). Repos move to each new LTS when it comes out (see `AGENTS.md`).

## Agent rules

`AGENTS.md` holds the coding standards every AI coding agent follows in repos made from this template; `CLAUDE.md` only points Claude Code at it. Put repo-specific rules at the end of `AGENTS.md`, not in a second file.

Enable the hooks once in every clone:

```bash
git config core.hooksPath .githooks
```

Agents must also set the owner's `user.name` and `user.email`.

## CI

Pushes to the default branch and pull requests run:

- `audit` — `npm audit --audit-level=high` (devDependencies included)
- `ci` — typecheck and tests
- `gitleaks` — secret scan that does not need GitHub Advanced Security
- `no-attribution` — cleans AI attribution from the PR description and fails on AI commit identity or remaining attribution

Every Monday morning `stay-current` compares `.nvmrc`, Java versions, and Expo against latest LTS/stable. When one is behind and the newer release is at least two weeks old, it opens one issue. It never changes code.

High or critical advisories fail the build. Do not use `npm audit fix --force`. Upgrade the offending package on its own branch.

This repository is private, so public repos cannot call its reusable workflows. Copy the workflow files, hooks, and `scripts/check-current.mjs` into those repos. Private DevilEars repos may copy the same files or call the reusable workflows at tag `v1` if Actions access allows it.

Existing repos should receive the workflows and missing files in a PR, not be recreated from this template.

After CI is green, the default branch should require the `audit`, `ci`, and `no-attribution` checks and require changes to go through a pull request.

## Licence

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Released under the [MIT Licence](LICENSE).  
Copyright © 2026 De Villiers Neethling.

You are free to use, modify, and distribute this template. Keep this licence on repos created from the template unless you choose a different one.
