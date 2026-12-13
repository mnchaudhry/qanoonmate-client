import { cn } from "@/lib/utils";
import { SECTION_TONE_CLASSES } from "../site-kit.constants";
import type { SiteSectionProps } from "../site-kit.types";

const SiteSection = ({ id, tone = "background", className, children }: SiteSectionProps) => (
  <section id={id} className={cn("px-4 py-24 md:px-6 md:py-36", SECTION_TONE_CLASSES[tone], className)}>
    <div className="mx-auto max-w-6xl">{children}</div>
  </section>
);

export default SiteSection;
