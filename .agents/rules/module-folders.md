# Module folders

A plain `name.ts` does not sit beside `name.types.ts`, `name.constants.ts`, `name.test.ts`, or any other `name.*.ts`. Once those siblings exist, the group becomes a folder:

```text
name/index.ts
name/name.types.ts
name/name.constants.ts
name/use-name.ts
```

A component is already a folder: `name/index.tsx` with those siblings beside it.

A module with no siblings stays a single file. Imports point at the folder.
