import { REVEAL_EASE } from "./site-kit.constants";
import type { RichTextValue } from "./site-kit.types";

export const richTextKey = (value: RichTextValue) => value.map((part) => (typeof part === "string" ? part : `${part.text}:${part.href}`)).join("|");

export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: REVEAL_EASE },
});
