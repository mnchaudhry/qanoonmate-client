# Git rules

Conventions for branches, commits, and pull requests on the QanoonMate client.

## Repositories

Two GitHub copies stay in sync. Pull requests and releases are opened on the primary. The deploy remote is the second copy.

- **`origin` (primary):** `git@mnc.github.com:mnchaudhry/qanoonmate-client.git` (`mnchaudhry/qanoonmate-client`)
- **`deploy` (active mirror):** `git@personal.github.com:naumanch969/qanoonmate-client.git` (`naumanch969/qanoonmate-client`)

`origin` has one push URL. Do not add the personal URL back as a second push URL on `origin`. The pipeline pushes each remote on its own.

Profiles live in `scripts/deploy-targets.mjs`. The active profile is `scripts/.active-deploy-profile` (or `QANOONMATE_DEPLOY_PROFILE`).

```bash
npm run pipeline -- set-deploy
npm run pipeline -- set-deploy personal
```

### Accounts

- Primary PRs and releases run as **`mnchaudhry`** (`gh auth switch -u mnchaudhry`).
- Deploy-mirror GitHub API calls run as **`naumanch969`**.
- The pipeline switches `gh` before each call. Switch back to the account you were using when you finish a manual `gh` command.

### Production author

Production is served by Vercel from the deploy remote. Vercel rejects a deployment when the commit author on `main` is not a member of the connected GitHub team, with "Account is blocked" (seen on 2026-12-14 with the mnchaudhry noreply address). The old release pipeline worked around this with an empty commit authored as `naumanch969 <mnauman.bese23seecs@seecs.edu.pk>`. Merging straight to `main` has no such commit, so a deploy of a mnchaudhry-authored head can be blocked.

## Merging to main

There is no release step. Branch from `main`, open a pull request into `main`, and merge it straight away (merge commit, no waiting on checks or review). No `dev` branch, no `Release vX.Y.Z` PR, no tag, no GitHub Release.

`scripts/pipeline.mjs` and the `release:*` npm scripts are no longer part of the flow. Do not run them. Production serves `main` through the deploy remote (see Repositories), and a merge to `origin/main` does not reach the deploy remote by itself.

## Branches

Never push commits straight to `main`. Never force-push `main`. Branch from `main` and open a pull request into `main`.

Branch names start with one of these prefixes and nothing else:

- `feat/` for a new capability, docs, or tooling
- `fix/` for a bug fix
- `hotfix/` for an urgent production fix

After the prefix, use 3 or 4 short kebab-case words.

```
feat/public-site-overhaul
fix/auth-localhost-origin
hotfix/webhook-signature-check
```

Every prefix branches from `main` and is merged into `main`.

## Commit messages

The subject completes this sentence, and the sentence itself is never written in the message:

> When this commit merge to branch, it will {commit message}

Start with the verb:

```
Add Stripe checkout and webhook billing routes
Update auth flow to trust localhost in development
Fix billing webhook signature verification
```

| Branch prefix | Subject starts with                                      |
| ------------- | -------------------------------------------------------- |
| `feat/`       | A verb such as Add, Update, Remove. Do not write `feat:` |
| `fix/`        | Fix                                                      |
| `hotfix/`     | Hotfix                                                   |

## Pull requests

- Every PR targets `main`.
- Title rules match commit subjects.
- Body says what merges and how to test it.
- Merge it as soon as it is open. Failing previews or checks are reported, not waited on.
- Open the PR on the primary repo.

```bash
gh pr create -R mnchaudhry/qanoonmate-client --base main --head feat/your-feature-name \
  --title "Add public site foundation" --body "..."
```

## Checklist

- Branch name is `feat/`, `fix/`, or `hotfix/` plus 3 or 4 kebab-case words, cut from `main`
- Title starts with the verb for that branch type
- Commit subject completes "When this commit merge to branch, it will …" without writing that prefix
- PR targets `main` and is merged
- `main` was not pushed to directly and was not force-pushed
