import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "no-restricted-syntax": [
        "warn",
        {
          selector: "ExportAllDeclaration",
          message:
            "Do not re-export with export *. Import from the defining module. See .agents/rules/no-reexports.md.",
        },
      ],
    }
  }
];

export default eslintConfig;
