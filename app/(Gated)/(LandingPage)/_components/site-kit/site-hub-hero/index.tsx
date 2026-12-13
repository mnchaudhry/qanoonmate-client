import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { SiteHubHeroProps } from "./site-hub-hero.types";

const SiteHubHero = ({ crumb, title, lead, primary, secondary }: SiteHubHeroProps) => (
  <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">{crumb}</span>
      </nav>
      <div className="grid items-end gap-6 lg:grid-cols-12">
        <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:col-span-7 lg:text-7xl">{title}</h1>
        <div className="flex flex-col gap-6 lg:col-span-5 lg:pb-2">
          <p className="text-lg leading-relaxed text-muted-foreground">{lead}</p>
          {primary || secondary ? (
            <div className="flex flex-wrap items-center gap-3">
              {primary ? (
                <Button asChild>
                  <Link href={primary.href}>
                    {primary.label}
                    <ArrowRight />
                  </Link>
                </Button>
              ) : null}
              {secondary ? (
                <Button asChild variant="ghost">
                  <Link href={secondary.href}>{secondary.label}</Link>
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  </section>
);

export default SiteHubHero;
