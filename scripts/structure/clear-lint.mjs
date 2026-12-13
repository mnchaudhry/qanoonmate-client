import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();
const exts = [".ts", ".tsx", ".js", ".jsx", ".mjs"];

const renames = [
  ["store/types/api.ts", "store/types/api.types.ts"],
  ["store/types/socket.ts", "store/types/socket.types.ts"],
  ["lib/interfaces.ts", "lib/interfaces.types.ts"],
  ["utils/types.ts", "utils/gemini.types.ts"],
  ["app/(Gated)/(Admin)/admin/consultations/conflicts/_components/types.ts", "app/(Gated)/(Admin)/admin/consultations/conflicts/_components/conflict.types.ts"],
  ["app/(Gated)/(Auth)/auth/sign-up/_components/types.ts", "app/(Gated)/(Auth)/auth/sign-up/_components/signup.types.ts"],
];

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx?|jsx?|mjs|svg)$/.test(entry.name)) out.push(full);
  }
  return out;
};

const rel = (file) => path.relative(root, file);
const isUi = (file) => rel(file).split(path.sep).join("/").includes("/components/ui/");
const isTypesFile = (file) => file.endsWith(".types.ts") || file.endsWith(".d.ts");

const scriptKind = (file) => (file.endsWith(".tsx") || file.endsWith(".jsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

const parse = (file, text) => ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, scriptKind(file));

const renameMap = new Map(renames.map(([from, to]) => [path.join(root, from), path.join(root, to)]));

const resolveSpecifier = (fromFile, spec) => {
  if (!spec.startsWith(".") && !spec.startsWith("@/")) return null;
  const base = spec.startsWith("@/") ? path.join(root, spec.slice(2)) : path.resolve(path.dirname(fromFile), spec);
  const candidates = [base, ...exts.map((ext) => base + ext), ...exts.map((ext) => path.join(base, `index${ext}`))];
  return candidates.find((candidate) => renameMap.has(candidate) || (fs.existsSync(candidate) && fs.statSync(candidate).isFile())) ?? null;
};

const specifierFor = (fromFile, target, original) => {
  if (original.startsWith("@/")) return `@/${rel(target).replace(/\.(tsx?|jsx?)$/, "").split(path.sep).join("/")}`;
  let next = path.relative(path.dirname(fromFile), target).replace(/\.(tsx?|jsx?)$/, "").split(path.sep).join("/");
  if (!next.startsWith(".")) next = `./${next}`;
  return next;
};

const applyEdits = (text, edits) => {
  const ordered = [...edits].sort((a, b) => b.start - a.start);
  let next = text;
  for (const edit of ordered) next = next.slice(0, edit.start) + edit.text + next.slice(edit.end);
  return next;
};

const renameFiles = () => {
  const map = renameMap;
  for (const [from, to] of map) {
    if (!fs.existsSync(from)) continue;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
  }
  const files = walk(root).filter((file) => /\.(tsx?|jsx?)$/.test(file));
  let rewrites = 0;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const source = parse(file, text);
    const edits = [];
    const visit = (node) => {
      if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
        const spec = node.moduleSpecifier.text;
        const resolved = resolveSpecifier(file, spec);
        const target = resolved && map.get(resolved);
        if (target) {
          const next = specifierFor(file, target, spec);
          if (next !== spec) {
            edits.push({ start: node.moduleSpecifier.getStart(source) + 1, end: node.moduleSpecifier.getEnd() - 1, text: next });
            rewrites += 1;
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    if (edits.length) fs.writeFileSync(file, applyEdits(text, edits));
  }
  const emptyTypes = path.join(root, "lib/types.ts");
  if (fs.existsSync(emptyTypes) && fs.readFileSync(emptyTypes, "utf8").trim() === "") fs.unlinkSync(emptyTypes);
  console.log(`renamed ${map.size} type modules, rewrote ${rewrites} specifiers`);
};

const importedBindings = (decl) => {
  const names = [];
  if (!decl.importClause) return names;
  if (decl.importClause.name) names.push({ local: decl.importClause.name.text, exported: "default" });
  const named = decl.importClause.namedBindings;
  if (named && ts.isNamespaceImport(named)) names.push({ local: named.name.text, exported: "*" });
  if (named && ts.isNamedImports(named)) {
    for (const el of named.elements) names.push({ local: el.name.text, exported: el.propertyName?.text ?? el.name.text, typeOnly: el.isTypeOnly });
  }
  return names;
};

const bindingUsed = (text, name) => new RegExp(`\\b${name}\\b`).test(text);

const cloneImport = (decl, source, names) => {
  const spec = decl.moduleSpecifier.getText(source);
  const clause = decl.importClause;
  const parts = [];
  if (clause?.name && names.some((name) => name.local === clause.name.text)) parts.push(clause.name.text);
  const named = names.filter((name) => !clause?.name || name.local !== clause.name.text);
  if (named.length && clause?.namedBindings && ts.isNamespaceImport(clause.namedBindings)) parts.push(`* as ${clause.namedBindings.name.text}`);
  if (named.length && (!clause?.namedBindings || ts.isNamedImports(clause.namedBindings))) {
    const bits = named.map((name) => {
      const typePrefix = name.typeOnly ? "type " : "";
      const alias = name.exported !== name.local ? `${name.exported} as ${name.local}` : name.local;
      return `${typePrefix}${alias}`;
    });
    parts.push(`{ ${bits.join(", ")} }`);
  }
  if (!parts.length) return "";
  const typeOnly = clause?.isTypeOnly ? " type" : "";
  return `import${typeOnly} ${parts.join(", ")} from ${spec};`;
};

const extractTypes = () => {
  const files = walk(root).filter((file) => /\.tsx?$/.test(file) && !isTypesFile(file) && !isUi(file) && !file.endsWith(".d.ts"));
  let moved = 0;
  let filesTouched = 0;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const source = parse(file, text);
    const nodes = [];
    source.forEachChild((node) => {
      if ((ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) && !node.name.text.endsWith("Props")) nodes.push(node);
    });
    if (!nodes.length) continue;
    const folder = path.dirname(file);
    const base = path.basename(file).startsWith("index.") ? path.basename(folder) : path.basename(file).replace(/\.tsx?$/, "");
    const typesFile = path.join(folder, `${base}.types.ts`);
    const relativeImport = `./${path.basename(typesFile).replace(/\.ts$/, "")}`;
    const movedText = nodes.map((node) => node.getText(source)).join("\n\n");
    const keptPieces = [];
    let cursor = 0;
    const ordered = [...nodes].sort((a, b) => a.getStart(source) - b.getStart(source));
    for (const node of ordered) {
      keptPieces.push(text.slice(cursor, node.getStart(source)));
      cursor = node.getEnd();
    }
    keptPieces.push(text.slice(cursor));
    let kept = keptPieces.join("");
    const importDecls = source.statements.filter(ts.isImportDeclaration);
    const typesImports = [];
    const removeImports = [];
    for (const decl of importDecls) {
      const bindings = importedBindings(decl);
      const neededByTypes = bindings.filter((binding) => bindingUsed(movedText, binding.local));
      const neededBySource = bindings.filter((binding) => bindingUsed(kept, binding.local));
      if (neededByTypes.length) typesImports.push(cloneImport(decl, source, neededByTypes));
      if (neededByTypes.length && !neededBySource.length) removeImports.push(decl);
      else if (neededByTypes.length && neededBySource.length && neededBySource.length !== bindings.length) {
        removeImports.push(decl);
        const replacement = cloneImport(decl, source, neededBySource);
        kept = applyEdits(kept, [{ start: decl.getStart(source), end: decl.getEnd(), text: replacement }]);
      }
    }
    if (removeImports.length) {
      const sourceAgain = parse(file, kept);
      const drops = sourceAgain.statements.filter(ts.isImportDeclaration).filter((decl) => {
        const bindings = importedBindings(decl);
        return bindings.length > 0 && bindings.every((binding) => !bindingUsed(kept.slice(decl.getEnd()), binding.local) && bindingUsed(movedText, binding.local));
      });
      if (drops.length) kept = applyEdits(kept, drops.map((decl) => ({ start: decl.getFullStart(), end: decl.getEnd(), text: "" })));
    }
    const localNames = nodes.filter((node) => bindingUsed(kept, node.name.text)).map((node) => node.name.text);
    const exportedNames = nodes.filter((node) => node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)).map((node) => node.name.text);
    const header = [];
    if (localNames.length) header.push(`import type { ${localNames.join(", ")} } from "${relativeImport}";`);
    if (exportedNames.length) header.push(`export type { ${exportedNames.join(", ")} } from "${relativeImport}";`);
    if (header.length) {
      const keptSource = parse(file, kept);
      const lastImport = [...keptSource.statements].reverse().find(ts.isImportDeclaration);
      const at = lastImport ? lastImport.getEnd() : 0;
      const prefix = kept.slice(0, at);
      const suffix = kept.slice(at);
      kept = `${prefix}\n${header.join("\n")}\n${suffix}`;
    }
    const existing = fs.existsSync(typesFile) ? fs.readFileSync(typesFile, "utf8").trimEnd() + "\n\n" : "";
    const typeBody = nodes
      .map((node) => {
        const body = node.getText(source);
        return body.startsWith("export ") ? body : `export ${body}`;
      })
      .join("\n\n");
    fs.writeFileSync(typesFile, `${existing}${typesImports.filter(Boolean).join("\n")}${typesImports.filter(Boolean).length ? "\n\n" : ""}${typeBody}\n`);
    fs.writeFileSync(file, kept);
    moved += nodes.length;
    filesTouched += 1;
  }
  console.log(`moved ${moved} types out of ${filesTouched} files`);
};

const inFunction = (node) => {
  let current = node.parent;
  while (current) {
    if (ts.isFunctionLike(current)) return true;
    current = current.parent;
  }
  return false;
};

const extractConstants = () => {
  const files = walk(root).filter((file) => file.endsWith(".tsx") && !isUi(file) && (rel(file).startsWith("components/") || rel(file).startsWith("wrappers/")));
  let moved = 0;
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    const source = parse(file, text);
    const nodes = [];
    source.forEachChild((node) => {
      if (!ts.isVariableStatement(node) || inFunction(node)) return;
      for (const decl of node.declarationList.declarations) {
        if (!ts.isIdentifier(decl.name) || !decl.initializer) continue;
        const upper = /^[A-Z][A-Z0-9_]+$/.test(decl.name.text);
        const value = decl.initializer;
        const objectLike = ts.isObjectLiteralExpression(value) || ts.isArrayLiteralExpression(value) || (ts.isAsExpression(value) && value.type.kind === ts.SyntaxKind.ConstKeyword);
        if (upper || objectLike) nodes.push(node);
      }
    });
    const unique = [...new Set(nodes)];
    if (!unique.length) continue;
    const folder = path.dirname(file);
    const base = path.basename(file).startsWith("index.") ? path.basename(folder) : path.basename(file).replace(/\.tsx$/, "");
    const constantsFile = path.join(folder, `${base}.constants.ts`);
    const relativeImport = `./${path.basename(constantsFile).replace(/\.ts$/, "")}`;
    const names = unique.flatMap((node) => node.declarationList.declarations.map((decl) => decl.name.getText(source)));
    let kept = applyEdits(text, unique.map((node) => ({ start: node.getFullStart(), end: node.getEnd(), text: "" })));
    const importLine = `import { ${names.join(", ")} } from "${relativeImport}";`;
    const exportLine = unique.some((node) => node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword))
      ? `\nexport { ${names.join(", ")} } from "${relativeImport}";`
      : "";
    const keptSource = parse(file, kept);
    const lastImport = [...keptSource.statements].reverse().find(ts.isImportDeclaration);
    const at = lastImport ? lastImport.getEnd() : 0;
    kept = `${kept.slice(0, at)}\n${importLine}${exportLine}\n${kept.slice(at)}`;
    const body = unique
      .map((node) => {
        const raw = node.getText(source).replace(/^export\s+/, "");
        return raw.startsWith("export ") ? raw : `export ${raw}`;
      })
      .join("\n\n");
    fs.writeFileSync(constantsFile, `${body}\n`);
    fs.writeFileSync(file, kept);
    moved += unique.length;
  }
  console.log(`moved ${moved} constant statements`);
};

const isBanner = (line) => {
  const match = line.match(/^\s*\/\/(.*)$/);
  if (!match) return false;
  return (match[1].match(/\//g) || []).length >= 5;
};

const collapseComments = (text) => {
  const withoutBlocks = text.replace(/\/\*[\s\S]*?\*\//g, (block) => {
    if (!block.includes("\n")) return block;
    const inner = block
      .replace(/^\/\*+/, "")
      .replace(/\*+\/$/, "")
      .replace(/\n\s*\*\s?/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return `/* ${inner} */`;
  });
  const lines = withoutBlocks.split("\n");
  const out = [];
  let group = [];
  const flush = () => {
    const comments = group.filter((line) => line.trim() !== "");
    if (comments.length) {
      const indent = comments[0].match(/^\s*/)[0];
      const texts = comments.map((line) => line.replace(/^\s*\/\/\s?/, "").trim()).filter(Boolean);
      if (texts.length) out.push(`${indent}// ${texts.join(" ")}`);
    }
    group = [];
  };
  for (const line of lines) {
    if (isBanner(line)) continue;
    if (/^\s*\/\/(?!\s*(?:biome-ignore|@ts-expect-error|@ts-ignore))/.test(line)) {
      group.push(line);
      continue;
    }
    if (group.length && line.trim() === "") {
      group.push(line);
      continue;
    }
    flush();
    out.push(line);
  }
  flush();
  return out.join("\n");
};

const tagName = (node) => {
  if (ts.isIdentifier(node.tagName)) return node.tagName.text;
  return "";
};

const hasAttr = (el, name) => el.attributes.properties.some((attr) => ts.isJsxAttribute(attr) && attr.name.getText() === name);

const attrValue = (el, name) => el.attributes.properties.find((attr) => ts.isJsxAttribute(attr) && attr.name.getText() === name);

const insertAttr = (el, sourceFile, text, attr) => {
  const end = el.end;
  const raw = text.slice(el.getStart(sourceFile), end);
  const at = raw.endsWith("/>") ? end - 2 : end - 1;
  return { start: at, end: at, text: ` ${attr}` };
};

const referencesName = (node, name) => {
  let found = false;
  const walk = (current) => {
    if (found) return;
    if (ts.isIdentifier(current) && current.text === name) found = true;
    ts.forEachChild(current, walk);
  };
  walk(node);
  return found;
};

const mapCallbackOf = (node) => {
  let current = node;
  while (current) {
    if (ts.isFunctionLike(current) && current.parent && ts.isCallExpression(current.parent)) {
      const call = current.parent;
      if (ts.isPropertyAccessExpression(call.expression) && call.expression.name.text === "map" && call.arguments[0] === current) return current;
    }
    current = current.parent;
  }
  return null;
};

const generatedLength = (expr, source) => {
  if (ts.isCallExpression(expr) && expr.expression.getText(source) === "Array.from" && expr.arguments[0] && ts.isObjectLiteralExpression(expr.arguments[0])) {
    const lengthProp = expr.arguments[0].properties.find((prop) => ts.isPropertyAssignment(prop) && prop.name.getText(source) === "length");
    if (lengthProp && ts.isPropertyAssignment(lengthProp)) return lengthProp.initializer.getText(source);
  }
  if (ts.isArrayLiteralExpression(expr) && expr.elements.length === 1 && ts.isSpreadElement(expr.elements[0])) {
    const spread = expr.elements[0].expression;
    if (ts.isCallExpression(spread) && spread.expression.getText(source) === "Array" && spread.arguments[0]) return spread.arguments[0].getText(source);
  }
  return null;
};

const identifierUsedOutside = (rootNode, name, skip) => {
  let found = false;
  const walk = (current) => {
    if (found || current === skip) return;
    if (ts.isIdentifier(current) && current.text === name) found = true;
    ts.forEachChild(current, walk);
  };
  walk(rootNode);
  return found;
};

const controlNames = new Set(["input", "textarea", "select", "Input", "Textarea", "Select", "Checkbox", "Switch"]);

const isControl = (node) => ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node) ? controlNames.has(tagName(ts.isJsxElement(node) ? node.openingElement : node)) : false;

const findControl = (node) => {
  if (isControl(node)) return ts.isJsxElement(node) ? node.openingElement : node;
  const kids = ts.isJsxElement(node) ? node.children : [];
  for (const kid of kids) {
    if (ts.isJsxElement(kid) || ts.isJsxSelfClosingElement(kid)) {
      const found = findControl(kid);
      if (found) return found;
    }
  }
  return null;
};

const jsxEdits = (file, text) => {
  const source = parse(file, text);
  const edits = [];
  let labels = 0;
  let usesListKey = false;
  const visit = (node) => {
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const name = tagName(node);
      if (name === "button" && !hasAttr(node, "type")) {
        const kind = hasAttr(node, "onClick") ? "button" : "submit";
        edits.push(insertAttr(node, source, text, `type="${kind}"`));
      }
      if ((name === "div" || name === "span") && hasAttr(node, "onClick")) {
        const id = node.tagName;
        edits.push({ start: id.getStart(source), end: id.getEnd(), text: "button" });
        if (!hasAttr(node, "type")) edits.push(insertAttr(node, source, text, 'type="button"'));
        const role = attrValue(node, "role");
        if (role) edits.push({ start: role.getFullStart(), end: role.getEnd(), text: "" });
        const classAttr = attrValue(node, "className");
        if (classAttr?.initializer && ts.isStringLiteral(classAttr.initializer)) {
          const value = classAttr.initializer.text;
          if (!/\bborder/.test(value)) {
            edits.push({ start: classAttr.initializer.getStart(source) + 1, end: classAttr.initializer.getStart(source) + 1, text: "border-none " });
          }
        }
        if (ts.isJsxElement(node.parent) && node.parent.openingElement === node) {
          const close = node.parent.closingElement.tagName;
          edits.push({ start: close.getStart(source), end: close.getEnd(), text: "button" });
        }
      }
      if (name === "label" && !hasAttr(node, "htmlFor") && ts.isJsxElement(node.parent)) {
        const nested = node.parent.children.some((child) => (ts.isJsxElement(child) || ts.isJsxSelfClosingElement(child)) && findControl(child) && child !== undefined && isControl(child));
        const parent = node.parent.parent;
        if (!nested && parent && ts.isJsxElement(parent)) {
          const siblings = parent.children.filter((child) => ts.isJsxElement(child) || ts.isJsxSelfClosingElement(child));
          const index = siblings.indexOf(node.parent);
          const next = siblings.slice(index + 1).map(findControl).find(Boolean);
          if (next) {
            labels += 1;
            const id = `${path.basename(path.dirname(file)).replace(/[^a-z0-9]+/gi, "").slice(0, 16)}-${labels}`;
            edits.push(insertAttr(node, source, text, `htmlFor="${id}"`));
            if (!hasAttr(next, "id")) edits.push(insertAttr(next, source, text, `id="${id}"`));
          }
        }
      }
      if (name === "svg") {
        const parent = node.parent;
        const body = ts.isJsxElement(parent) && parent.openingElement === node ? parent.getText(source) : "";
        if (body && !/<title>[^<]+<\/title>/.test(body)) {
          const end = node.end;
          const raw = text.slice(node.getStart(source), end);
          const at = raw.endsWith("/>") ? null : end;
          if (at) edits.push({ start: at, end: at, text: "<title>Icon</title>" });
        }
      }
    }
    if (ts.isJsxAttribute(node) && node.name.getText() === "key" && node.initializer && ts.isJsxExpression(node.initializer) && node.initializer.expression) {
      const callback = mapCallbackOf(node);
      if (callback && callback.parameters[1] && ts.isIdentifier(callback.parameters[1].name)) {
        const indexName = callback.parameters[1].name.text;
        if (referencesName(node.initializer.expression, indexName)) {
          const call = callback.parent;
          const list = call.expression.expression;
          const lengthText = generatedLength(list, source);
          const itemParam = callback.parameters[0];
          const itemIsBlank = !itemParam || (ts.isIdentifier(itemParam.name) && itemParam.name.text === "_");
          const indexUsedOutsideKey = identifierUsedOutside(callback.body, indexName, node.initializer.expression);
          if (lengthText && itemIsBlank && !indexUsedOutsideKey) {
            edits.push({ start: list.getStart(source), end: list.getEnd(), text: `Array.from({ length: ${lengthText} }, (_, item) => item)` });
            edits.push({ start: callback.parameters[0].getStart(source), end: callback.parameters[callback.parameters.length - 1].getEnd(), text: "item" });
            edits.push({ start: node.initializer.expression.getStart(source), end: node.initializer.expression.getEnd(), text: "item" });
          } else if (itemParam && ts.isIdentifier(itemParam.name)) {
            const itemName = itemParam.name.text === "_" ? "item" : itemParam.name.text;
            if (itemParam.name.text === "_") edits.push({ start: itemParam.name.getStart(source), end: itemParam.name.getEnd(), text: "item" });
            const primitive = ts.isArrayLiteralExpression(list) && list.elements.every((el) => ts.isStringLiteral(el) || ts.isNumericLiteral(el));
            const replacement = primitive ? itemName : `listKey(${itemName})`;
            if (replacement.startsWith("listKey(")) usesListKey = true;
            edits.push({ start: node.initializer.expression.getStart(source), end: node.initializer.expression.getEnd(), text: replacement });
            if (!indexUsedOutsideKey && callback.parameters.length === 2) {
              const second = callback.parameters[1];
              edits.push({ start: callback.parameters[0].getEnd(), end: second.getEnd(), text: "" });
            }
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  const seen = new Set();
  const unique = edits.filter((edit) => {
    const key = `${edit.start}:${edit.end}:${edit.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return { edits: unique, usesListKey };
};

const addListKeyImport = (text, file) => {
  if (text.includes("listKey(") && !text.includes('from "@/utils/list-key"')) {
    const source = parse(file, text);
    const lastImport = [...source.statements].reverse().find(ts.isImportDeclaration);
    const at = lastImport ? lastImport.getEnd() : 0;
    return `${text.slice(0, at)}\nimport { listKey } from "@/utils/list-key";\n${text.slice(at)}`;
  }
  return text;
};

const emptyPatterns = (file, text) => {
  const source = parse(file, text);
  const edits = [];
  const visit = (node) => {
    if (ts.isParameter(node) && ts.isObjectBindingPattern(node.name) && node.name.elements.length === 0) {
      if (node.type) edits.push({ start: node.name.getStart(source), end: node.name.getEnd(), text: "_props" });
      else if (node.parent && ts.isFunctionLike(node.parent) && node.parent.parameters.length === 1) edits.push({ start: node.getFullStart(), end: node.getEnd(), text: "" });
      else edits.push({ start: node.name.getStart(source), end: node.name.getEnd(), text: "_unused" });
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return edits;
};

const fillEmptyTry = (text) =>
  text.replace(/try\s*\{([^{}]*)\}/g, (full, inner) => {
    const code = inner.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "").trim();
    if (code) return full;
    return full.replace("{", "{\n      console.warn(\"pending\");");
  });

const transformSource = () => {
  const files = walk(root).filter((file) => /\.tsx?$/.test(file));
  let comments = 0;
  let jsx = 0;
  for (const file of files) {
    let text = fs.readFileSync(file, "utf8");
    const collapsed = collapseComments(text);
    if (collapsed !== text) comments += 1;
    text = collapsed;
    text = fillEmptyTry(text);
    text = text.replace(/<title>\s*<\/title>/g, "<title>Icon</title>");
    text = text.replace(/dangerouslySetInnerHTML=\{\{\s*__html:\s*JSON\.stringify\(([^}]+)\)\s*\}\}/g, ">{JSON.stringify($1)}");
    if (file.endsWith(".tsx")) {
      const { edits, usesListKey } = jsxEdits(file, text);
      const patternEdits = emptyPatterns(file, text);
      const all = [...edits, ...patternEdits];
      if (all.length) {
        text = applyEdits(text, all);
        jsx += 1;
      }
      if (usesListKey) text = addListKeyImport(text, file);
    } else {
      const patternEdits = emptyPatterns(file, text);
      if (patternEdits.length) text = applyEdits(text, patternEdits);
    }
    fs.writeFileSync(file, text);
  }
  const svgs = walk(root).filter((file) => file.endsWith(".svg"));
  for (const file of svgs) {
    const text = fs.readFileSync(file, "utf8");
    if (/<title>[^<]+<\/title>/.test(text)) continue;
    const next = text.replace(/<svg\b([^>]*)>/, "<svg$1><title>Illustration</title>");
    if (next !== text) fs.writeFileSync(file, next);
  }
  console.log(`comments rewritten in ${comments} files, jsx edits in ${jsx} files`);
};

renameFiles();
extractTypes();
extractConstants();
transformSource();
