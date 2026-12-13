import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apply = process.argv.includes("--apply");
const roots = ["app", "components", "hooks", "lib", "wrappers", "store", "utils", "context", "constants"];
const reserved = new Set([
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

const toKebab = (stem) =>
  stem
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/[_\s]+/g, "-")
    .toLowerCase();

const walk = (dir, out) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith(".d.ts")) out.push(full);
  }
};

const files = [];
for (const name of roots) {
  const dir = path.join(root, name);
  if (fs.existsSync(dir)) walk(dir, files);
}
const firebase = path.join(root, "firebaseConfig.ts");
if (fs.existsSync(firebase)) files.push(firebase);

const nextPath = (file) => {
  const base = path.basename(file);
  if (reserved.has(base) || base === "index.ts" || base === "index.tsx") return file;
  const stem = base.replace(/\.(tsx|ts)$/, "");
  const kebab = toKebab(stem);
  const dir = path.dirname(file);
  if (base.endsWith(".tsx")) return path.join(dir, kebab, "index.tsx");
  if (kebab === stem) return file;
  return path.join(dir, `${kebab}.ts`);
};

const map = new Map();
for (const file of files) map.set(file, nextPath(file));

const destinations = new Map();
for (const [from, to] of map) {
  if (destinations.has(to) && destinations.get(to) !== from) {
    console.error(`Collision\n  ${destinations.get(to)}\n  ${from}\n  -> ${to}`);
    process.exit(1);
  }
  destinations.set(to, from);
}

const moves = [...map.entries()].filter(([from, to]) => from !== to);
console.log(`${moves.length} files move`);

const exts = [".tsx", ".ts", ".jsx", ".js"];
const resolveFile = (abs) => {
  if (map.has(abs) || fs.existsSync(abs)) return abs;
  for (const ext of exts) {
    const file = abs + ext;
    if (map.has(file) || fs.existsSync(file)) return file;
  }
  for (const ext of exts) {
    const file = path.join(abs, `index${ext}`);
    if (map.has(file) || fs.existsSync(file)) return file;
  }
  return null;
};

const resolveSpec = (fromFile, spec) => {
  if (spec.startsWith("@/")) return resolveFile(path.join(root, spec.slice(2)));
  if (!spec.startsWith(".")) return null;
  return resolveFile(path.resolve(path.dirname(fromFile), spec));
};

const specifier = (fromNew, targetOld, spec) => {
  const targetNew = map.get(targetOld) ?? targetOld;
  if (spec.startsWith("@/")) {
    let rel = path.relative(root, targetNew).replaceAll("\\", "/");
    rel = rel.replace(/\/index\.(tsx|ts|jsx|js)$/, "").replace(/\.(tsx|ts|jsx|js)$/, "");
    return `@/${rel}`;
  }
  let rel = path.relative(path.dirname(fromNew), targetNew).replaceAll("\\", "/");
  rel = rel.replace(/\/index\.(tsx|ts|jsx|js)$/, "").replace(/\.(tsx|ts|jsx|js)$/, "");
  if (!rel.startsWith(".")) rel = `./${rel}`;
  return rel;
};

const rewrite = (source, fromFile) => {
  const fromNew = map.get(fromFile) ?? fromFile;
  const replaceSpec = (spec) => {
    const target = resolveSpec(fromFile, spec);
    if (!target) return spec;
    return specifier(fromNew, target, spec);
  };
  let next = source.replace(
    /((?:import|export)\s+(?:type\s+)?[\s\S]*?\sfrom\s+)(['"])([^'"]+)\2/g,
    (full, lead, quote, spec) => `${lead}${quote}${replaceSpec(spec)}${quote}`,
  );
  next = next.replace(/import\s*\(\s*(['"])([^'"]+)\1\s*\)/g, (full, quote, spec) => `import(${quote}${replaceSpec(spec)}${quote})`);
  return next;
};

if (!apply) {
  for (const [from, to] of moves.slice(0, 30)) {
    console.log(`${path.relative(root, from)} -> ${path.relative(root, to)}`);
  }
  process.exit(0);
}

const rewritten = new Map();
for (const file of files) rewritten.set(file, rewrite(fs.readFileSync(file, "utf8"), file));

for (const [from, to] of moves) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, rewritten.get(from));
}
for (const [from, to] of moves) {
  if (from !== to) fs.unlinkSync(from);
}
for (const [from, to] of map) {
  if (from === to) fs.writeFileSync(from, rewritten.get(from));
}

const emptyDirs = [];
const sweep = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) sweep(path.join(dir, entry.name));
  }
  if (fs.readdirSync(dir).length === 0) emptyDirs.push(dir);
};
for (const name of roots) sweep(path.join(root, name));
for (const dir of emptyDirs) fs.rmdirSync(dir);
console.log("applied");
