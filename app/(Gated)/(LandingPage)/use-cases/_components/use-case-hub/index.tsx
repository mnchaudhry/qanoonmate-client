import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import StructuredData from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import SiteFaq from "../../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../../_components/site-kit/site-faq/site-faq.utils";
import SiteSection from "../../../_components/site-kit/site-section";
import type { UseCaseHubContent } from "../../_content/audience.types";

const UseCaseHub = ({ content }: { content: UseCaseHubContent }) => (
  <>
    <StructuredData data={toFaqStructuredData(content.faqs)} />
    <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-foreground">Use cases</span>
        </nav>
        <p className="text-sm font-medium text-primary">{content.eyebrow}</p>
        <h1 className="max-w-4xl text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl">{content.title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{content.lead}</p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild>
            <Link href={content.primary.href}>
              {content.primary.label}
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href={content.secondary.href}>{content.secondary.label}</Link>
          </Button>
        </div>
      </div>
    </section>
    <SiteSection className="pt-0 md:pt-0">
      <div className="flex flex-col gap-12">
        <h2 className="max-w-2xl text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{content.cardsTitle}</h2>
        <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
          {content.cards.map((card) => (
            <li key={card.href}>
              <Link href={card.href} className="group flex flex-col gap-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-secondary">
                  <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-2xl font-medium tracking-tight text-foreground">{card.title}</h3>
                  <p className="max-w-md text-base leading-relaxed text-muted-foreground">{card.body}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Open the page
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
    <SiteFaq tone="background" title={content.faqTitle} items={content.faqs} />
  </>
);

export default UseCaseHub;
