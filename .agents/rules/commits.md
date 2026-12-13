# Commits

Follow `GIT_RULES.md`.

The subject completes: "When this commit merge to branch, it will {subject}."

- Start with an imperative verb: Add, Update, Remove, Fix, Hotfix.
- No `feat:` or `fix:` prefix. On a `fix/` branch the verb is Fix. On a `hotfix/` branch the verb is Hotfix.
- One logical change per commit.
- Do not commit secrets or `.env*` files.

Run `npm run lint` on the files you changed before committing. Do not bypass hooks.
