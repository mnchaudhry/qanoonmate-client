import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { GuideContent } from "../../../_content/guides.types";

const GuideHero = ({ hero }: { hero: GuideContent["hero"] }) => (
  <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span>Guides</span>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">{hero.crumb}</span>
      </nav>
      <div className="flex max-w-3xl flex-col gap-5">
        <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">{hero.title}</h1>
        <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{hero.lead}</p>
      </div>
      <div className="grid overflow-hidden rounded-3xl bg-secondary lg:grid-cols-12">
        <div className="relative aspect-[16/10] lg:col-span-8 lg:aspect-auto lg:min-h-96">
          <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover" />
        </div>
        <dl className="flex flex-col justify-center divide-y divide-border px-6 py-2 lg:col-span-4 lg:px-8">
          {hero.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 py-5">
              <dt className="text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="text-lg font-medium leading-snug text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default GuideHero;
