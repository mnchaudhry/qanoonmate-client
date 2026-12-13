# Git workflow

Follow `GIT_RULES.md` at the repo root. This file is the short form.

- `main` is what is released. `dev` is the integration branch.
- Do not commit on `main` or `dev`. Do not push commits to them. Do not force-push them.
- `feat/` and `fix/` branch from `dev` and open a pull request into `dev`.
- `hotfix/` branches from `main` and opens pull requests into `main` and `dev`.
- Sending a release is `npm run release` (patch), `npm run release:minor`, or `npm run pipeline -- release --major`. It opens `dev` → `main`, merges, tags, and syncs both remotes.
- The empty release commit is authored as `mnchaudhry <254150676+mnchaudhry@users.noreply.github.com>`.
