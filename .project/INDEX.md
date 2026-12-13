# `.project` map

This folder is the shared brain for the client. Do not put guidelines in a random README.

## Boot

1. This file
2. `PROJECT.md`
3. `GIT_RULES.md` at the repo root before any git operation
4. `preferences/INDEX.md`
5. The domain or guide for the task
6. `DESIGN_SYSTEM.md` when the task touches UI

## Tree

```
.project/
  INDEX.md
  PROJECT.md
  OWNERSHIP.md
  DESIGN_SYSTEM.md
  agents/            one file per role
  domains/           subject facts
  guides/            public-page SEO
  preferences/       how we implement a recurring pattern
```

## When someone says "remember this"

| They mean                         | Write here                                           | Also                                                                                                     |
| --------------------------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| How we always implement something | `preferences/<topic>.md`                             | Add a row to `preferences/INDEX.md`. Add matching thin pointers in `.cursor/rules/` and `.claude/rules/` |
| A product fact                    | `PROJECT.md` or `domains/<topic>.md`                 |                                                                                                          |
| Visual look or tokens             | `DESIGN_SYSTEM.md` and `preferences/clear-design.md` | Do not change token values to chase a new look                                                           |
| SEO for public pages              | `guides/public-page-seo.md`                          |                                                                                                          |
| Git, branches, releases           | `GIT_RULES.md`                                       |                                                                                                          |

How we work is a preference. What is true is a domain or `PROJECT.md`.
