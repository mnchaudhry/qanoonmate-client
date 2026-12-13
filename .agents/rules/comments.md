# Comments

A comment is the exception. Use one only for a why the code cannot show: a security constraint, a vendor quirk, a deliberate trade-off.

- One line. `//` or a one-line `/** ... */`. No block comment over several lines, and no stacked `//` lines. Enforced by `biome-plugins/one-line-comments.js`.
- If it needs a paragraph, put it in a rule file or the pull request.
- `biome-ignore` carries its reason on the same line.
- Do not restate the code, leave commented-out code, or add a `TODO`.
