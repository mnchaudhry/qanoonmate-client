# QanoonMate client

Project memory lives in `../.project/` (project root) and code rules in `AGENTS.md`. Do not duplicate them here. Do not add new guidelines to this file.

## Boot

1. `../.project/README.md` and its "Start of a session"
2. `AGENTS.md`
3. `GIT_RULES.md` before git operations
4. `../.project/foundation/design-system.md` if you touch UI
5. `../.project/guides/public-page-seo.md` if you touch a public page

`.claude/rules/` and `.cursor/rules/` are thin pointers. Edit the `../.project` guide or `.agents/rules` file, then keep the pointers in sync.

## Structural rules

@AGENTS.md
@.agents/rules/frontend.md
@.agents/rules/shadcn.md
@.agents/rules/comments.md
@.agents/rules/code-style.md
@.agents/rules/file-size.md
@.agents/rules/no-reexports.md
@.agents/rules/types.md
@.agents/rules/file-conventions.md
@.agents/rules/module-folders.md
@.agents/rules/hooks.md
@.agents/rules/commits.md
@.agents/rules/pull-requests.md
@.agents/rules/git-workflow.md

## Remember

When someone says "remember this", "guideline", "preference", or "always do this", follow `~/playbook/routing.md` and write a guide in `../.project/guides/`.
