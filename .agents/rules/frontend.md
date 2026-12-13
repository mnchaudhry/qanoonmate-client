# Frontend

This is one Next.js app, not a package monorepo. Routes stay in `app/`. Shared UI stays in `components/`.

## Route files

Next owns these names, and they stay where the router expects them: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `template.tsx`, `route.ts`, `sitemap.ts`, `robots.ts`, the root `layout.tsx`, and `globals.css`.

Everything else is a component folder or a plain module.

## File conventions

Enforced by `biome-plugins/module-file-names.js` and Biome `useFilenamingConvention`.

| File                  | Holds                                                |
| --------------------- | ---------------------------------------------------- |
| `index.tsx`           | the folder's one component and its own `*Props` type |
| `use-<name>.ts`       | state, effects, mutations, forms, event handlers     |
| `<name>.types.ts`     | every other type and interface                       |
| `<name>.constants.ts` | module-level lists, maps, and `UPPER_CASE` values    |
| `<name>.utils.ts`     | pure helpers                                         |
| `<name>.ts`           | other plain modules                                  |

- Kebab-case file names.
- A component is `<name>/index.tsx`, not `name.tsx`. Imports stay `./name`.
- `components/ui` is the shadcn set. The CLI writes a flat file. Move it to `<name>/index.tsx` after adding it.
- One component per `.tsx` file outside `components/ui`. Enforced by `biome-plugins/one-component-per-file.js`.
- At most one hook call per `.tsx` in `components/` and `wrappers/`. Wrap the rest in `use-<name>.ts`. Enforced by `biome-plugins/max-one-hook-call.js` and `logic-in-hooks.grit`.
- Types live in `<name>.types.ts`. Only `*Props` may stay in the component. Enforced by `types-in-types-files.grit`.
- No TypeScript `enum` in new code. `lib/enums.ts` is the existing set. Prefer a union or an `as const` map.
- No value re-exports. Import from the file that defines the symbol.

## Server and client

Server components by default. Add `"use client"` on the leaf that needs state or browser APIs, not on a whole route.

## Shared UI

Look in `components/ui` and `components/` before adding a primitive. See `shadcn.md`.
