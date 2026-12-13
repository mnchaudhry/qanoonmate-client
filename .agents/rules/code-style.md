# Code style

New code follows these rules. Do not reformat unrelated files to match them.

- Prefer arrow functions for new functions and components.
- Keep a named import on one line when it fits in about 100 characters.
- Keep a short parameter list on one line.
- Do not introduce `any`. Name the type. Existing `any` stays until that file is already being edited for another reason. The ESLint rule is off so the current app can lint. That is not permission to add more.
- Do not use `export *`. ESLint warns on `ExportAllDeclaration`. See `no-reexports.md`.
