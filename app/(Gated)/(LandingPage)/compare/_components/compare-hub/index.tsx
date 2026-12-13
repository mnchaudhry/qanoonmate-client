import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import StructuredData from "@/components/structured-data";
import { Button } from "@/components/ui/button";
import SiteFaq from "../../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../../_components/site-kit/site-faq/site-faq.utils";
import SiteSection from "../../../_components/site-kit/site-section";
import type { CompareHubContent } from "../../_content/compare.types";

const CompareHub = ({ content }: { content: CompareHubContent }) => (
  <>
    <StructuredData data={toFaqStructuredData(content.faqs)} />
    <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-foreground">Compare</span>
        </nav>
        <h1 className="max-w-4xl text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">{content.title}</h1>
        <p className="max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">{content.lead}</p>
        <Button asChild>
          <Link href="/chat">
            Ask a legal question
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
    <SiteSection className="pt-0 md:pt-0">
      <div className="mx-auto flex max-w-4xl flex-col gap-10">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{content.cardsTitle}</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {content.cards.map((card) => (
            <li key={card.href}>
              <Link href={card.href} className="flex h-full flex-col gap-3 rounded-3xl bg-secondary p-8 transition-colors hover:bg-[var(--canvas)]">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{card.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">{card.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SiteSection>
    <SiteFaq tone="background" title={content.faqTitle} items={content.faqs} />
  </>
);

export default CompareHub;
