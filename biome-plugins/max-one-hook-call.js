// A .tsx component may call at most one hook; wrap the rest in use-<name>.ts (.agents/rules/frontend.md).
import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

const HOOK_CALL = /(?:^|[^.\w])(?:React\.)?(use[A-Z][A-Za-z0-9]*)\s*\(/g;

const skipPath = (path) => {
  const normalized = path.replaceAll("\\", "/");
  if (!normalized.endsWith(".tsx")) return true;
  if (normalized.includes("/app/")) return true;
  if (normalized.includes("/components/ui/")) return true;
  if (normalized.includes("/lib/")) return true;
  if (/\.(test|spec)\.tsx$/.test(normalized)) return true;
  const base = normalized.slice(normalized.lastIndexOf("/") + 1);
  if (/^use-/.test(base)) return true;
  return false;
};

const hookCallsIn = (text) => {
  const names = [];
  HOOK_CALL.lastIndex = 0;
  for (const match of text.matchAll(HOOK_CALL)) {
    names.push(match[1]);
  }
  return names;
};

export const maxOneHookCall = defineRule({
  query: ast("JS_MODULE"),
  run(node, ctx) {
    if (skipPath(ctx.filePath)) return;
    const names = hookCallsIn(node.text);
    if (names.length <= 1) return;
    registerDiagnostic(node, "error", `A .tsx file may have at most one hook call (found ${names.join(", ")}). Move them into a colocated use-<name>.ts and call that once.`);
  },
});
