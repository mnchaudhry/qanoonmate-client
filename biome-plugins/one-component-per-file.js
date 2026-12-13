// At most one React component per .tsx file (.agents/rules/frontend.md).
import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

const ARROW = /(?:^|\n)(?:export\s+)?(?:default\s+)?const\s+([A-Z][A-Za-z0-9]*)\s*=\s*(?:async\s*)?\(/g;
const FUNCTION = /(?:^|\n)(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s+([A-Z][A-Za-z0-9]*)\s*\(/g;

const componentNames = (text) => {
  const names = [];
  for (const re of [ARROW, FUNCTION]) {
    re.lastIndex = 0;
    for (const match of text.matchAll(re)) {
      names.push(match[1]);
    }
  }
  return names;
};

export const oneComponentPerFile = defineRule({
  query: ast("JS_MODULE"),
  run(node, ctx) {
    const path = ctx.filePath.replaceAll("\\", "/");
    if (!path.endsWith(".tsx")) return;
    if (path.includes("/components/ui/")) return;

    const names = componentNames(node.text);
    if (names.length <= 1) return;

    registerDiagnostic(node, "error", `One component per .tsx file; found ${names.join(", ")}. Move extras into their own <name>/index.tsx folders.`);
  },
});
