# No re-exports

Do not re-export values. Import from the file that defines the symbol. Enforced by Biome `noBarrelFile` and `noReExportAll`.

```ts
import { useAuthorization } from "@/hooks/use-authorization";
```

A type-only re-export (`export type { ... } from`) is allowed.
