# Git rules

Conventions for branches, commits, pull requests, and releases on the QanoonMate client.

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

### Release author

Production is served by Vercel. Vercel rejects a deployment when the commit author on `main` is not a member of the connected GitHub team.

The pipeline's empty `Release vX.Y.Z` commit is authored as:

`naumanch969 <mnauman.bese23seecs@seecs.edu.pk>`

Vercel production only deploys a `main` whose head commit is authored with `mnauman.bese23seecs@seecs.edu.pk`. Any other author (including the mnchaudhry noreply address) is rejected with "Account is blocked". Feature commits keep the normal local git author. Only the empty release commit uses this address. If production moves to a different GitHub account, change `RELEASE_AUTHOR` in `scripts/deploy-targets.mjs` before the next release.

## Automated pipeline

```bash
npm run pipeline:status
npm run pipeline:sync
npm run pipeline -- merge-feature feat/your-feature-name
npm run release:patch
npm run release:minor
npm run pipeline -- hotfix hotfix/your-fix-name
```

`pipeline:sync` pushes every local branch. It does not force-push. Use `release` to ship `dev` to `main`. Do not use sync as a substitute for a pull request.

### What `npm run release` does

Sending a release means this sequence:

1. Checks that the working tree is clean.
2. Computes the next semver tag from git tags (`v1.0.0` if none match `vX.Y.Z`).
3. Pulls the latest `dev`.
4. Opens and merges the release PR `dev` → `main` on `mnchaudhry/qanoonmate-client` as `mnchaudhry`. The title is `Release vX.Y.Z`.
5. Updates local `main`.
6. Creates an empty `Release vX.Y.Z` commit on `main` authored as the release author above.
7. Creates and pushes the tag to **`origin` and `deploy`**.
8. Publishes GitHub Releases on both repositories, each with that repo's account.
9. Merges `main` back into `dev` and pushes `dev` to both remotes.
10. Prints a table of `main` and `dev` hashes on local, primary, and deploy.

Patch, minor, and major follow semver. `npm run release:patch` is the default send. A hotfix uses `npm run pipeline -- hotfix hotfix/<name>` and always bumps the patch number.

## Branches

Never push commits straight to `dev` or `main`. Never force-push `main` or `dev`. Branch and open a pull request.

`dev` was created once at the same commit as `main` so the integration branch exists. That seed is not a license to push later commits there.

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

| Prefix    | Branch from | Pull request into |
| --------- | ----------- | ----------------- |
| `feat/`   | `dev`       | `dev`             |
| `fix/`    | `dev`       | `dev`             |
| `hotfix/` | `main`      | `main` and `dev`  |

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

- Feature and fix PRs target `dev`.
- A release PR targets `main` with head `dev` and title `Release vX.Y.Z`.
- Title rules match commit subjects.
- Body says what merges and how to test it.
- Merge when checks are green. Do not merge a PR whose required checks failed.
- Open the PR on the primary repo.

```bash
gh pr create -R mnchaudhry/qanoonmate-client --base dev --head feat/your-feature-name \
  --title "Add public site foundation" --body "..."
```

## Checklist

- Branch name is `feat/`, `fix/`, or `hotfix/` plus 3 or 4 kebab-case words
- Title starts with the verb for that branch type
- Commit subject completes "When this commit merge to branch, it will …" without writing that prefix
- PR targets `dev`, or `main` for a release
- `main` and `dev` were not pushed directly and were not force-pushed
