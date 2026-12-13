# Comments

Code explains itself through names, types, and small functions.

Comment only for a why the code cannot show: a security constraint, a vendor quirk, or a deliberate trade-off. Never comment what the code does.

- One line. `//` or a one-line `/** … */`. No stacked comment lines and no multi-line block used as a paragraph.
- If it needs a paragraph, put it in a rule file or the pull request.
- No commented-out code. No `TODO` comments. No section banners.

When you touch a file, remove comments that break these rules.
