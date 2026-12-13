# Types in `.types.ts`

Every `type` and `interface` lives in a colocated `<name>.types.ts`. Enforced by `biome-plugins/types-in-types-files.grit`.

A component's own `*Props` type may stay in its `index.tsx`.

Do not use a bare `types.ts` filename. Use `<name>.types.ts`. A type-only re-export from a `.types.ts` file is allowed. A value re-export is not.
