# No re-exports

Do not re-export values. Import from the file that defines the symbol.

```ts
import { Widget } from "@/components/widget/widget";
```

`export *` is warned by ESLint (`no-restricted-syntax` on `ExportAllDeclaration`). Existing barrels stay until that file is edited. Do not add a new one.

Type-only re-exports (`export type { … } from`) are allowed.

A thin `app/` page may re-export a default from its module when the page file is only the route entry. Prefer rendering the module directly when the page is already that component.
