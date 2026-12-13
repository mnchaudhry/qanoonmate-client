import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SiteHubHero from "../../../_components/site-kit/site-hub-hero";
import SiteSection from "../../../_components/site-kit/site-section";
import { GUIDES_HUB_COPY } from "../../_content/guides-hub.copy";
import { getGuides } from "../../_content/guides.utils";

const GuidesHub = () => (
  <>
    <SiteHubHero {...GUIDES_HUB_COPY.hero} />
    <SiteSection className="pt-0 md:pt-0">
      <div className="flex flex-col gap-10">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{GUIDES_HUB_COPY.cardsTitle}</h2>
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {getGuides().map((guide) => (
            <li key={guide.slug}>
              <Link href={`/guides/${guide.slug}`} className="group flex flex-col gap-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-secondary">
                  <Image src={guide.hero.image.src} alt={guide.hero.image.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-medium tracking-tight text-foreground">{guide.hero.title}</h3>
                  <p className="line-clamp-2 text-base leading-relaxed text-muted-foreground">{guide.hero.lead}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    {GUIDES_HUB_COPY.openLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
  </>
);

export default GuidesHub;
