# Constants, types, and hooks

## `*.constants.ts`

Export `const` values, frozen objects, and lookup tables. Do not export functions. Put functions in a sibling `*.utils.ts`.

User-facing copy does not go in `*.constants.ts`. Headlines, body, CTAs, and FAQ answers live in the component or a colocated `*.copy.tsx`. A constants file holds ids, hrefs, and icon keys.

## `*.types.ts`

Export `type` and `interface` from a colocated `*.types.ts`. Do not declare shared types in `index.tsx`, a hook, or a constants file.

Component-only props may stay in the `.tsx` until a second file needs them. Then move them to `*.types.ts`. Name the file `<name>.types.ts`, not `types.ts`.

## Hooks

Component logic lives in a colocated `use-{name}.ts`. The component file renders. The hook holds state, effects, and handlers.
