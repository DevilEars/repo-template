# Repo setup (run once)

Follow this after creating a repo from this template, or when retrofitting
an existing DevilEars repo. The `repo-defaults` skill has the same steps.

1. Settings → Code security and analysis:
   - Dependabot alerts and Dependabot security updates: on
   - Secret scanning: on
   - Push protection: on
   - Private vulnerability reporting: on (when the repo is public, or when
     the plan allows it)
   If GitHub refuses, stop and tell the user the exact message. Continue
   with the file-based defaults (Dependabot YAML, audit gate, Gitleaks)
   either way.
2. Confirm `.github/dependabot.yml` is on the default branch.
3. Keep the MIT license unless the user picked a different one. Copyright
   holder: De Villiers Neethling.
4. Pin Node in `.nvmrc` to the latest LTS (26 now). CI must use `node-version-file: .nvmrc`.
   Leave a repo on another version if the user chose it (for example Guitar
   Tabs on 26).
5. If there is a lockfile outside npm workspaces, add a Dependabot npm entry
   and a second audit job (or a second `npm-audit.yml` call) for that directory.
6. Workflows:
   - This template is **private**. Public repos cannot call its reusable
     workflows. Copy `.github/workflows/ci.yml`,
     `.github/workflows/gitleaks.yml`,
     `.github/workflows/no-attribution.yml` and
     `.github/workflows/stay-current.yml` into the new repo, with
     `.githooks/commit-msg`, `.githooks/pre-commit` and
     `scripts/check-current.mjs`. Run
     `git config core.hooksPath .githooks` once in every clone, and set the
     owner's `user.name` and `user.email` in any clone an agent commits from.
   - Private DevilEars repos may copy the same files, or call
     `DevilEars/repo-template/.github/workflows/npm-audit.yml@v1` and
     `node-ci.yml@v1` if Actions access on this template allows it.
7. Default branch may be `main` or `master`; both are in the workflow triggers.
8. After the first green CI run, require the `audit`, `ci` and
   `no-attribution` checks on the default branch, and require a pull request (0 approving reviews is fine).
   If the plan refuses branch protection or rulesets, report the exact API
   error and do not fake it.
9. Copy `AGENTS.md` and `CLAUDE.md` into the repo. If the repo already has an
   `AGENTS.md` or `CLAUDE.md`, merge its rules into the "Repo-specific rules"
   section of `AGENTS.md` and make `CLAUDE.md` the single line `@AGENTS.md`.
   Copy `.claude/settings.json`, or merge its `attribution` block into the
   repo's existing one, so Claude Code adds no attribution to commits or pull
   requests.
