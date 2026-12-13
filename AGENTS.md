# AGENTS.md

Shared instructions for every agent in the QanoonMate client. Chat is not memory. Git is the changelog.

## Read on spawn

1. `.project/INDEX.md`
2. `.project/PROJECT.md`
3. `GIT_RULES.md` before any branch, commit, pull request, or release
4. `.project/preferences/INDEX.md` and open only the rows that match the task
5. The domain doc for the task
6. `.project/DESIGN_SYSTEM.md` when the task touches UI
7. `.project/guides/public-page-seo.md` when the task touches a public page

Then read the code you are about to change.

When someone says "remember this", "guideline", "preference", or "always do this", write it under `.project/` using the routing table in `.project/INDEX.md`. Keep `.claude/rules/` and `.cursor/rules/` as thin pointers at those files. Do not leave the rule only in chat.

## Rules

Structural code rules live in `.agents/rules/`. `CLAUDE.md` imports that folder.

- Frontend structure, shadcn, comments, code style, file size, types, hooks, module folders, and no re-exports
- Commits, pull requests, and git workflow (the workflow file points at `GIT_RULES.md`)

Design, copy, and SEO rules live in `.project/`. Product claims from other repos do not apply here.

## Layout

This repo is the Next.js client. It is not a monorepo.

```
app/                 routes. Next files stay here (page, layout, route). Components are <name>/index.tsx
components/          shared UI, including components/ui
biome.json           lint and format. Plugins live in biome-plugins/
scripts/pipeline.mjs release pipeline
.project/            design, SEO, and preferences
.agents/rules/       structural code rules
GIT_RULES.md         branches, commits, releases
```

Run from the repo root: `npm run dev`, `npm run build`, `npm run lint`.

## Universal rules

1. Follow `GIT_RULES.md` for every branch, commit, pull request, and release.
2. Keep the color tokens in `app/globals.css`. Public pages follow `.project/DESIGN_SYSTEM.md` and `.project/preferences/clear-design.md`.
3. Public pages follow `.project/guides/public-page-seo.md`.
4. Do not re-export values. Import from the file that defines the symbol.
5. Put types in a colocated `*.types.ts`, constants in `*.constants.ts`, and component logic in a colocated `use-{name}.ts` hook.
6. Avoid `any`. A comment is one line, and only for a why the code cannot show.
7. New user-facing copy has no em dash. See `.project/preferences/no-em-dash.md`.
8. This foundation does not redesign pages. A visual overhaul is a later change that still keeps the current tokens.

## Nothing pretends to work

A control whose feature is not built should show an honest unavailable state. Do not use a dead click, a `#` href, or invented data presented as real.
