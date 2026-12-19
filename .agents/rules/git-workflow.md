# Git workflow

Follow `GIT_RULES.md` at the repo root. This file is the short form.

- `main` is the only long-lived branch. There is no `dev` and no release step.
- Do not commit on `main`. Do not push commits to it. Do not force-push it.
- `feat/`, `fix/` and `hotfix/` all branch from `main` and open a pull request into `main`.
- Merge the pull request as soon as it is open. Do not run `npm run release` or `scripts/pipeline.mjs`.
