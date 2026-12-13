import { ArrowRight, ChevronRight, Scale } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { UseCaseContent } from "../../../_content/audience.types";

const UseCaseHero = ({ hero }: { hero: UseCaseContent["hero"] }) => (
  <section className="bg-background px-6 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
    <div className="mx-auto flex max-w-6xl flex-col gap-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-muted-foreground">Use cases</span>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">{hero.crumb}</span>
      </nav>
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-6">
          <p className="text-sm font-medium text-primary">{hero.eyebrow}</p>
          <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl">{hero.title}</h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">{hero.lead}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild>
              <Link href={hero.primary.href}>
                {hero.primary.label}
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href={hero.secondary.href}>{hero.secondary.label}</Link>
            </Button>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-secondary sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image src={hero.image.src} alt={hero.image.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-5 left-5 flex max-w-xs items-center gap-3 rounded-2xl bg-background p-3 pr-5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Scale className="h-5 w-5" aria-hidden />
            </span>
            <span className="flex flex-col">
              <span className="text-xs text-muted-foreground">{hero.badge.label}</span>
              <span className="text-sm font-medium text-foreground">{hero.badge.value}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default UseCaseHero;
