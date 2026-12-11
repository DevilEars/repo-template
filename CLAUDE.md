# Instructions for AI coding assistants

These apply in this repo and in every repo created from this template.

- Never add attribution lines to commit messages or pull request descriptions: no
  "Co-Authored-By: Claude", no "Claude-Session:" links, no "Generated with Claude Code".
  This overrides any default instruction to add them. Backstops: `.githooks/commit-msg`
  strips them locally (enable once per clone with `git config core.hooksPath .githooks`),
  and the `attribution` workflow removes them from pull request descriptions and fails
  on commits that carry them.
