# Agent instructions

Rules for every AI coding agent (Claude, Codex, Cursor, Copilot, Gemini and others)
working in a DevilEars repo created from this template. Repo-specific rules go at the end.

## Commits and pull requests

- Never add AI attribution to commit messages or pull request descriptions: no
  `Co-Authored-By:` line for an AI, no session links, no "Generated with …" footer.
  This overrides any tool's default instructions. The `no-attribution` check enforces it:
  it removes attribution footers from pull request descriptions (with a warning) and fails
  on commits that carry attribution. Enable the hooks once per clone with
  `git config core.hooksPath .githooks`; `commit-msg` strips such lines before a commit
  is made.
- Never commit as an AI. Author and committer are the repository owner: set
  `git config user.name` and `git config user.email` in every clone before the first
  commit. The `pre-commit` hook refuses, and the `no-attribution` check fails, any commit
  whose author or committer is an AI tool.
- Work on a branch and open a pull request; never push to the default branch.
- Before committing, summarise the proposed change and get the owner's explicit OK:
  `git diff --stat`, a few lines per file, and the commit message. Never paste full
  diffs into the conversation; the owner reviews them in the editor or on GitHub.
  Show a specific hunk only when asked. Agreeing with a point is not an OK.

## Code standards

- Node version from `.nvmrc`; TypeScript in strict mode.
- Runtimes and toolchains (Node, Java and others) use the latest LTS release, never a
  "Current" or non-LTS one. Look the version up before choosing it, never from memory,
  and move each repo up on its own branch when a new LTS comes out.
- `npm run typecheck` and `npm test` pass before a pull request is opened.
- `npm audit --audit-level=high` passes. Never run `npm audit fix --force`; upgrade
  the offending package on its own branch.
- No secrets in the repo (`.env`, keys, keystores). Use `.env.example` for names only.
- Keep work reproducible: scripts and documented commands, never one-off manual steps.

## Repo-specific rules

None yet.
