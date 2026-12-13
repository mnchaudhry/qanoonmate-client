import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import SiteSection from "../../../../_components/site-kit/site-section";
import type { CompareContent } from "../../../_content/compare.types";

const CompareVerdict = ({ content }: { content: CompareContent }) => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-secondary lg:col-span-5">
        <Image src={content.verdictImage.src} alt={content.verdictImage.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-col gap-8 lg:col-span-7">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{content.verdictTitle}</h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {[content.pickOurs, content.pickTheirs].map((pick, index) => (
            <div key={pick.title} className={cn("flex flex-col gap-4 border-t-2 pt-5", { "border-primary": index === 0, "border-border": index !== 0 })}>
              <h3 className={cn("text-lg font-semibold", { "text-primary": index === 0, "text-foreground": index !== 0 })}>{pick.title}</h3>
              <ul className="flex flex-col gap-3">
                {pick.points.map((point) => (
                  <li key={point} className="text-base leading-relaxed text-muted-foreground">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Button asChild className="self-start">
          <Link href={content.cta.href}>
            {content.cta.label}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  </SiteSection>
);

export default CompareVerdict;
