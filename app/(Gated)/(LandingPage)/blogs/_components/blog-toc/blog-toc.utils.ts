import type { TocHeading } from "./blog-toc.types";

export const slugifyHeading = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const extractHeadings = (markdown: string): TocHeading[] => {
  const seen = new Map<string, number>();
  const headings: TocHeading[] = [];

  for (const line of markdown.split("\n")) {
    const match = /^##\s+(.+)$/.exec(line.trim());
    if (!match?.[1]) continue;
    const text = match[1].trim();
    const base = slugifyHeading(text) || "section";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    headings.push({ id: count === 0 ? base : `${base}-${count}`, text, depth: 2 });
  }

  return headings;
};
