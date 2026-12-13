// Component files are <name>/index.tsx. Hooks are use-<name>.ts. Other .ts files use the allowed suffixes.
import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

const ROOTS = ["/app/", "/components/", "/hooks/", "/lib/", "/wrappers/", "/store/", "/utils/", "/context/", "/constants/"];
const RESERVED = new Set([
  "page.tsx",
  "layout.tsx",
  "loading.tsx",
  "error.tsx",
  "not-found.tsx",
  "template.tsx",
  "default.tsx",
  "global-error.tsx",
  "route.ts",
  "route.tsx",
  "sitemap.ts",
  "robots.ts",
  "middleware.ts",
  "instrumentation.ts",
  "manifest.ts",
  "icon.tsx",
  "opengraph-image.tsx",
  "twitter-image.tsx",
]);

const KEBAB = "[a-z0-9]+(?:-[a-z0-9]+)*";
const SUFFIXES = ["types", "constants", "utils", "test"];
const COMPONENT_FILE = /^index(?:\.test)?\.tsx$/;
const COPY_FILE = new RegExp(`^${KEBAB}\\.copy\\.tsx$`);
const HOOK_FILE = new RegExp(`^use-${KEBAB}(?:\\.test)?\\.ts$`);
const TS_FILE = new RegExp(`^${KEBAB}(?:\\.(?:${SUFFIXES.join("|")}))?\\.ts$`);

const fileName = (filePath) => {
  const normalized = filePath.replaceAll("\\", "/");
  return normalized.slice(normalized.lastIndexOf("/") + 1);
};

export const moduleFileNames = defineRule({
  query: ast("JS_MODULE"),
  run(node, ctx) {
    const normalized = ctx.filePath.replaceAll("\\", "/");
    if (!ROOTS.some((root) => normalized.includes(root))) return;
    const name = fileName(normalized);
    if (RESERVED.has(name) || !/\.(ts|tsx)$/.test(name) || name.endsWith(".d.ts")) return;

    let message = null;
    if (name.startsWith("use-")) {
      if (!HOOK_FILE.test(name)) message = "Hooks are use-<name>.ts, for example use-sign-in.ts.";
    } else if (name.endsWith(".tsx")) {
      if (!COMPONENT_FILE.test(name) && !COPY_FILE.test(name)) {
        message = `Every component lives in its own folder as <name>/index.tsx. Move it to ${name.replace(/\.tsx$/, "/index.tsx")}.`;
      }
    } else if (!TS_FILE.test(name)) {
      message = `Use kebab-case, with an optional suffix .${SUFFIXES.join(", .")}.`;
    }
    if (message) registerDiagnostic(node, "error", message);
  },
});
