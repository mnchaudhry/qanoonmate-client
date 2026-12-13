"use client";

import { cn } from "@/lib/utils";
import { SECTION_TONE_CLASSES } from "../site-kit.constants";
import type { SiteFaqProps } from "../site-kit.types";
import FaqRow from "./faq-row";
import { SITE_FAQ_COPY } from "./site-faq.copy";
import { useSiteFaq } from "./use-site-faq";

const SiteFaq = ({ tone = "surface", eyebrow = SITE_FAQ_COPY.eyebrow, title, description, items }: SiteFaqProps) => {
  const { openIndex, toggle } = useSiteFaq();

  return (
    <section className={cn("px-4 py-24 md:px-6 md:py-36", SECTION_TONE_CLASSES[tone])}>
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 flex flex-col gap-4 text-center md:mb-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</span>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">{title}</h2>
          {description && <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
        </div>
        <div className="border-t border-border text-left">
          {items.map((item, index) => (
            <FaqRow key={item.question} item={item} index={index} isOpen={openIndex === index} onToggle={() => toggle(index)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SiteFaq;
