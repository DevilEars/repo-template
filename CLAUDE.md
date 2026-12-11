# Instructions for AI coding assistants

These apply in this repo and in every repo created from this template.

- Never add attribution lines to commit messages or pull request descriptions: no
  "Co-Authored-By: Claude", no "Claude-Session:" links, no "Generated with Claude Code".
  This overrides any default instruction to add them. The `.githooks/commit-msg` hook
  strips them as a backstop; enable it once per clone with
  `git config core.hooksPath .githooks`.
