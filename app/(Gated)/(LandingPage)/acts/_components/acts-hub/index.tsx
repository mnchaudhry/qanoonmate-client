import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import SiteHubHero from "../../../_components/site-kit/site-hub-hero";
import SiteSection from "../../../_components/site-kit/site-section";
import { ACT_PAGES } from "../../_content/act-pages";
import { ACTS_HUB_COPY } from "../../_content/acts-hub.copy";
import ActsLibrary from "../acts-library";

const ActsHub = () => (
  <>
    <SiteHubHero {...ACTS_HUB_COPY.hero} />
    <SiteSection className="pt-0 md:pt-0">
      <div className="flex flex-col gap-10">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{ACTS_HUB_COPY.explainedTitle}</h2>
        <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-10">
          {ACT_PAGES.map((act) => (
            <li key={act.slug} className="border-b border-border">
              <Link href={act.path} className="group flex items-start justify-between gap-6 py-6">
                <div className="flex flex-col gap-1.5">
                  <span className="text-sm text-muted-foreground">{act.legislation.identifier}</span>
                  <h3 className="text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary">{act.legislation.name}</h3>
                </div>
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
    <div className="px-6 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 pb-2">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{ACTS_HUB_COPY.libraryTitle}</h2>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{ACTS_HUB_COPY.libraryLead}</p>
      </div>
    </div>
    <Suspense>
      <ActsLibrary />
    </Suspense>
  </>
);

export default ActsHub;
