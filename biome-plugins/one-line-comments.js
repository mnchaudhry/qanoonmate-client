// Comments are one line only (.agents/rules/comments.md). Multi-line blocks and stacked // lines are banned.
import { ast, defineRule, registerDiagnostic } from "@biomejs/runtime/plugin";

const DIRECTIVE = /^\/\/\s*(?:biome-ignore|@ts-expect-error|@ts-ignore)/;

const walkTokens = (node, visit) => {
  if (!node || typeof node.childrenWithTokens !== "function") return;
  for (const child of node.childrenWithTokens()) {
    if (!child) continue;
    if (typeof child.leadingComments === "function") {
      visit(child);
    } else if (typeof child.childrenWithTokens === "function") {
      walkTokens(child, visit);
    }
  }
};

const checkCommentList = (comments) => {
  let previousWasPlain = false;
  for (const comment of comments) {
    if (comment.kind === "multiLineComment") {
      registerDiagnostic(comment, "error", "Multi-line block comment. Cut it to one line, or drop it.");
      previousWasPlain = false;
      continue;
    }
    const plain = comment.text.startsWith("//") && !DIRECTIVE.test(comment.text);
    if (plain && previousWasPlain) {
      registerDiagnostic(comment, "error", "Stacked // comments. Cut them to one line, or drop them.");
      previousWasPlain = false;
      continue;
    }
    previousWasPlain = plain;
  }
};

export const oneLineComments = defineRule({
  query: ast("JS_MODULE"),
  run(node) {
    walkTokens(node, (token) => {
      checkCommentList(token.leadingComments());
      checkCommentList(token.trailingComments());
    });
  },
});
