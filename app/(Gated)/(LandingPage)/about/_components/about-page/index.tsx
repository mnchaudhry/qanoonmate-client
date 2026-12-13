import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SiteSection from "../../../_components/site-kit/site-section";
import { ABOUT_COPY } from "../../_content/about.copy";

const AboutPage = () => (
  <>
    <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-foreground">{ABOUT_COPY.hero.crumb}</span>
        </nav>
        <h1 className="max-w-4xl text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">{ABOUT_COPY.hero.title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{ABOUT_COPY.hero.lead}</p>
        <div className="relative aspect-[21/9] overflow-hidden rounded-3xl bg-secondary">
          <Image src={ABOUT_COPY.hero.image.src} alt={ABOUT_COPY.hero.image.alt} fill priority sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
    <SiteSection className="pt-0 md:pt-0">
      <div className="flex flex-col gap-10">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{ABOUT_COPY.whatTitle}</h2>
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_COPY.what.map((item) => (
            <li key={item.href} className="bg-background">
              <Link href={item.href} className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-secondary">
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-medium tracking-tight text-foreground">{item.title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
    <SiteSection className="pt-0 md:pt-0">
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl lg:col-span-4">{ABOUT_COPY.howTitle}</h2>
        <ol className="flex flex-col lg:col-span-8">
          {ABOUT_COPY.how.map((item, index) => (
            <li key={item.title} className="grid gap-2 border-t border-border py-6 last:border-b md:grid-cols-12">
              <span className="text-sm font-medium tabular-nums text-primary md:col-span-1">0{index + 1}</span>
              <h3 className="text-xl font-medium tracking-tight text-foreground md:col-span-4">{item.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground md:col-span-7">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </SiteSection>
    <SiteSection className="pt-0 md:pt-0">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-canvas p-8 md:flex-row md:items-center md:p-12">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-medium tracking-tight text-foreground md:text-4xl">{ABOUT_COPY.closing.title}</h2>
          <p className="text-lg text-muted-foreground">{ABOUT_COPY.closing.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={ABOUT_COPY.closing.primary.href}>
              {ABOUT_COPY.closing.primary.label}
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href={ABOUT_COPY.closing.secondary.href}>{ABOUT_COPY.closing.secondary.label}</Link>
          </Button>
        </div>
      </div>
    </SiteSection>
  </>
);

export default AboutPage;
