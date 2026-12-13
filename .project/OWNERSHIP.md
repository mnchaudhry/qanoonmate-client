# Ownership

| Path                                                                 | Who edits it                              |
| -------------------------------------------------------------------- | ----------------------------------------- |
| `GIT_RULES.md`, `scripts/pipeline.mjs`, `scripts/deploy-targets.mjs` | Whoever is changing the release flow      |
| `.project/DESIGN_SYSTEM.md`, `.project/preferences/clear-design.md`  | Whoever is changing visual rules          |
| `.project/guides/public-page-seo.md`                                 | Whoever is changing public-page SEO rules |
| `.agents/rules/`                                                     | Whoever is changing structural code rules |
| `app/`, `components/`                                                | Whoever is changing the product           |

Edit the canonical file, then update the thin pointer under `.claude/rules/` and `.cursor/rules/` in the same change. Do not keep a second full copy of a rule.
