// Named import / export-from braces stay on one line (.agents/rules/code-style.md).
import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

const hasNewline = (text) => typeof text === "string" && text.includes("\n");

export const oneLineImports = defineRule({
  query: ast("JS_NAMED_IMPORT_SPECIFIERS", "JS_EXPORT_NAMED_FROM_CLAUSE"),
  run(node) {
    if (!hasNewline(node.text)) return;
    registerDiagnostic(node, "error", 'Keep named imports/exports on one line: import { A, B } from "…".');
  },
});
