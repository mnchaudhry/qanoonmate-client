import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const HOOK = /^use[A-Z]/;

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith(".tsx") && !full.includes(`${path.sep}components${path.sep}ui${path.sep}`)) out.push(full);
  }
  return out;
};

const parse = (file, text) => ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const isHookCall = (node) => {
  if (!ts.isCallExpression(node)) return false;
  if (ts.isIdentifier(node.expression)) return HOOK.test(node.expression.text);
  if (ts.isPropertyAccessExpression(node.expression) && node.expression.expression.getText() === "React") return HOOK.test(node.expression.name.text);
  return false;
};

const has = (node, pred) => {
  let found = false;
  const walk = (current) => {
    if (found) return;
    if (pred(current)) found = true;
    ts.forEachChild(current, walk);
  };
  walk(node);
  return found;
};

const containsHook = (node) => has(node, isHookCall);
const containsJsx = (node) => has(node, (current) => ts.isJsxElement(current) || ts.isJsxSelfClosingElement(current) || ts.isJsxFragment(current));
const referenced = (text, name) => new RegExp(`\\b${name}\\b`).test(text);

const bindingNames = (name) => {
  if (!name) return [];
  if (ts.isIdentifier(name)) return [name.text];
  if (ts.isObjectBindingPattern(name) || ts.isArrayBindingPattern(name)) return name.elements.flatMap((element) => ("name" in element ? bindingNames(element.name) : []));
  return [];
};

const declaredNames = (stmt) => {
  if (ts.isFunctionDeclaration(stmt) && stmt.name) return [stmt.name.text];
  if (!ts.isVariableStatement(stmt)) return [];
  return stmt.declarationList.declarations.flatMap((decl) => bindingNames(decl.name));
};

const componentsOf = (source) => {
  const found = [];
  for (const stmt of source.statements) {
    if (ts.isFunctionDeclaration(stmt) && stmt.name && /^[A-Z]/.test(stmt.name.text) && stmt.body) found.push({ name: stmt.name.text, fn: stmt, body: stmt.body });
    if (!ts.isVariableStatement(stmt)) continue;
    for (const decl of stmt.declarationList.declarations) {
      if (!ts.isIdentifier(decl.name) || !/^[A-Z]/.test(decl.name.text) || !decl.initializer || !ts.isArrowFunction(decl.initializer) || !ts.isBlock(decl.initializer.body)) continue;
      found.push({ name: decl.name.text, fn: decl.initializer, body: decl.initializer.body });
    }
  }
  return found;
};

const importBindings = (decl) => {
  const names = [];
  if (!decl.importClause) return names;
  if (decl.importClause.name) names.push(decl.importClause.name.text);
  const named = decl.importClause.namedBindings;
  if (named && ts.isNamespaceImport(named)) names.push(named.name.text);
  if (named && ts.isNamedImports(named)) {
    for (const element of named.elements) names.push(element.name.text);
  }
  return names;
};

const hookFileFor = (file) => {
  const folder = path.dirname(file);
  const base = path.basename(file) === "index.tsx" ? path.basename(folder) : path.basename(file, ".tsx");
  return path.join(folder, `use-${base}.ts`);
};

const extractFile = (file) => {
  const original = fs.readFileSync(file, "utf8");
  const source = parse(file, original);
  const moduleHooks = source.statements.filter((stmt) => {
    if (ts.isFunctionDeclaration(stmt) && stmt.name && HOOK.test(stmt.name.text)) return containsHook(stmt);
    if (!ts.isVariableStatement(stmt)) return false;
    return stmt.declarationList.declarations.some((decl) => ts.isIdentifier(decl.name) && HOOK.test(decl.name.text) && containsHook(stmt));
  });
  const components = componentsOf(source).filter((component) => containsHook(component.body));
  if (!moduleHooks.length && !components.length) return false;

  const pieces = [];
  const edits = [];
  for (const stmt of moduleHooks) {
    if (containsJsx(stmt)) return `skip ${file}: hook module contains JSX`;
    pieces.push(stmt.getText(source));
    edits.push({ start: stmt.getFullStart(), end: stmt.getEnd(), text: "" });
  }

  for (const component of [...components].reverse()) {
    const statements = [...component.body.statements];
    const hooked = statements.filter(containsHook);
    if (!hooked.length) continue;
    if (hooked.some(containsJsx)) return `skip ${path.relative(process.cwd(), file)}: ${component.name} mixes hooks and JSX`;
    const start = statements.indexOf(hooked[0]);
    const end = statements.indexOf(hooked[hooked.length - 1]);
    const region = statements.slice(start, end + 1);
    if (region.some(containsJsx)) return `skip ${path.relative(process.cwd(), file)}: ${component.name} has JSX between hooks`;
    const moved = region.map((stmt) => stmt.getText(source)).join("\n");
    const declared = region.flatMap(declaredNames);
    const rest = component.body.getText(source).replace(moved, "");
    const returned = declared.filter((name) => referenced(rest, name));
    const args = [];
    const params = [];
    for (const param of component.fn.parameters) {
      const names = bindingNames(param.name);
      const used = names.filter((name) => referenced(moved, name));
      if (!used.length) continue;
      if (ts.isIdentifier(param.name)) {
        args.push(param.name.text);
        params.push(param.type ? `${param.name.text}: ${param.type.getText(source)}` : param.name.text);
      } else {
        args.push(`{ ${used.join(", ")} }`);
        params.push(`{ ${used.join(", ")} }${param.type ? `: ${param.type.getText(source)}` : ""}`);
      }
    }
    const fn = `use${component.name}`;
    const call = returned.length ? `const { ${returned.join(", ")} } = ${fn}(${args.join(", ")});` : `${fn}(${args.join(", ")});`;
    pieces.push(`export const ${fn} = (${params.join(", ")}) => {\n${moved}\n  return { ${returned.join(", ")} };\n};`);
    edits.push({ start: region[0].getFullStart(), end: region[region.length - 1].getEnd(), text: `\n  ${call}\n` });
  }

  if (!pieces.length) return false;
  let next = original;
  for (const edit of edits.sort((a, b) => b.start - a.start)) next = next.slice(0, edit.start) + edit.text + next.slice(edit.end);
  const hookBody = pieces.join("\n\n");
  const imports = source.statements.filter(ts.isImportDeclaration).filter((decl) => importBindings(decl).some((name) => referenced(hookBody, name)));
  const importText = imports.map((decl) => decl.getText(source)).join("\n");
  const client = original.startsWith('"use client"') ? '"use client";\n\n' : "";
  const hookPath = hookFileFor(file);
  const existing = fs.existsSync(hookPath) ? `${fs.readFileSync(hookPath, "utf8").trim()}\n\n` : "";
  fs.writeFileSync(hookPath, `${existing}${client}${importText}${importText ? "\n\n" : ""}${hookBody}\n`);
  fs.writeFileSync(file, next);
  return `extracted ${path.relative(process.cwd(), file)}`;
};

const files = [...walk(path.join(root, "components")), ...walk(path.join(root, "wrappers"))];
for (const file of files) {
  const result = extractFile(file);
  if (result) console.log(result);
}
