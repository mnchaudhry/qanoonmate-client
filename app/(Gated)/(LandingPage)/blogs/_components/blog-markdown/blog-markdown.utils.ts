import type { ReactNode } from "react";
import { slugifyHeading } from "../blog-toc/blog-toc.utils";

export const nodeText = (node: ReactNode): string => {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  return "";
};

export const headingId = (children: ReactNode) => slugifyHeading(nodeText(children)) || undefined;

export const splitIntro = (markdown: string) => {
  const index = markdown.search(/^##\s/m);
  if (index <= 0) return { intro: "", body: markdown };
  return { intro: markdown.slice(0, index).trim(), body: markdown.slice(index) };
};
