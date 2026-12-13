import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const root = process.cwd();

const walk = (dir, out = []) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === "dist") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
};

const scriptKind = (file) => (file.endsWith(".tsx") || file.endsWith(".jsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

const collapseComments = (file, text) => {
  const kind = scriptKind(file);
  const scanner = ts.createScanner(ts.ScriptTarget.Latest, false, kind, text);
  const edits = [];
  while (true) {
    const token = scanner.scan();
    if (token === ts.SyntaxKind.EndOfFileToken) break;
    if (token !== ts.SyntaxKind.MultiLineCommentTrivia) continue;
    const start = scanner.getTokenStart();
    const end = scanner.getTextPos();
    const comment = text.slice(start, end);
    if (!comment.includes("\n")) continue;
    const inner = comment
      .replace(/^\/\*+/, "")
      .replace(/\*+\/$/, "")
      .replace(/\n\s*\*\s?/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    edits.push({ start, end, text: `/* ${inner} */` });
  }
  let next = text;
  for (const edit of edits.sort((a, b) => b.start - a.start)) next = next.slice(0, edit.start) + edit.text + next.slice(edit.end);
  const lines = next.split("\n");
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
    const body = line.match(/^\s*\/\/(.*)$/);
    if (body && (body[1].match(/\//g) || []).length >= 5) continue;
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

const joinImports = (text) =>
  text.replace(/\b(import|export)(\s+type)?([\s\S]*?)\{([^}]+)\}(\s*from\s*["'][^"']+["'];?)/g, (match, keyword, typeWord, before, body, from) => {
    if (!body.includes("\n")) return match;
    if (before.includes(";")) return match;
    const names = body
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    return `${keyword}${typeWord || ""}${before.replace(/\s+/g, " ")}{ ${names.join(", ")} }${from}`;
  });

const hideDecorativeSvgs = (text) =>
  text.replace(/<svg\b([^>]*?)>(\s*<title>Icon<\/title>)?/g, (match, attrs, title) => {
    if (/\baria-hidden=/.test(attrs) || /\baria-label=/.test(attrs)) return title ? `<svg${attrs}>` : match;
    return `<svg${attrs} aria-hidden="true">`;
  });

const renameHookTypes = () => {
  const files = walk(root).filter((file) => path.basename(file).startsWith("use-") && file.endsWith(".types.ts"));
  const map = new Map();
  for (const file of files) {
    const next = path.join(path.dirname(file), path.basename(file).replace(/^use-/, ""));
    fs.renameSync(file, next);
    map.set(file, next);
  }
  if (!map.size) return;
  for (const file of walk(root).filter((item) => /\.tsx?$/.test(item))) {
    let text = fs.readFileSync(file, "utf8");
    let changed = false;
    for (const [from, to] of map) {
      const fromSpec = `./${path.basename(from, ".ts")}`;
      const toSpec = `./${path.basename(to, ".ts")}`;
      if (text.includes(fromSpec)) {
        text = text.split(fromSpec).join(toSpec);
        changed = true;
      }
    }
    if (changed) fs.writeFileSync(file, text);
  }
  console.log(`renamed ${map.size} hook type files`);
};

renameHookTypes();
let comments = 0;
let imports = 0;
let svgs = 0;
for (const file of walk(root).filter((item) => /\.tsx?$/.test(item))) {
  const original = fs.readFileSync(file, "utf8");
  let text = collapseComments(file, original);
  const joined = joinImports(text);
  text = joined;
  if (file.endsWith(".tsx")) {
    const hidden = hideDecorativeSvgs(text);
    if (hidden !== text) svgs += 1;
    text = hidden;
  }
  if (text !== original) {
    if (text !== joinImports(original)) comments += 1;
    fs.writeFileSync(file, text);
    imports += 1;
  }
}
console.log(`rewrote ${imports} files, svg tags ${svgs}, comment touches ${comments}`);
