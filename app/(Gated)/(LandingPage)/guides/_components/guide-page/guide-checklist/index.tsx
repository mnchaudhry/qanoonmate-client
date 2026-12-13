import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import SiteSection from "../../../../_components/site-kit/site-section";
import type { GuideContent } from "../../../_content/guides.types";

const GuideChecklist = ({ guide }: { guide: GuideContent }) => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-6 rounded-3xl bg-[var(--canvas)] p-8 md:p-10">
        <h2 className="text-3xl font-medium tracking-tight text-foreground">{guide.checklistTitle}</h2>
        <ul className="flex flex-col gap-3">
          {guide.checklist.map((item) => (
            <li key={item} className="flex gap-3 text-lg text-foreground">
              <Check className="mt-1.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-6 rounded-3xl bg-secondary p-8 md:p-10">
        <h2 className="text-3xl font-medium tracking-tight text-foreground">Read next</h2>
        <ul className="flex flex-col divide-y divide-border">
          {guide.related.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="group flex items-center justify-between gap-4 py-4 text-lg text-foreground">
                {link.label}
                <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </SiteSection>
);

export default GuideChecklist;
