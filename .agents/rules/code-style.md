# Code style

Functions are arrow functions.

```ts
export const SignInForm = ({ defaultNext }: SignInFormProps) => {
  // ...
};
```

Named imports and exports stay on one line. Enforced by Biome `expand: "never"`, `lineWidth: 200`, and `biome-plugins/one-line-imports.js`.

```ts
import { DropdownMenu, DropdownMenuContent } from "@/components/ui/dropdown-menu";
```

Keep a parameter list on one line when it fits that width.
