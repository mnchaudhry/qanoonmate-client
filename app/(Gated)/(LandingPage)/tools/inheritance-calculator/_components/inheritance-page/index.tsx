import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import StructuredData from "@/components/structured-data";
import SiteFaq from "../../../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../../../_components/site-kit/site-faq/site-faq.utils";
import SiteSection from "../../../../_components/site-kit/site-section";
import { INHERITANCE_COPY } from "./inheritance.copy";
import InheritanceCalculator from "./inheritance-calculator";

const origin = () => (process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "");

const InheritancePage = () => {
  const copy = INHERITANCE_COPY;
  return (
    <>
      <StructuredData data={toFaqStructuredData(copy.faqs)} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: origin() },
            { "@type": "ListItem", position: 2, name: copy.crumb, item: `${origin()}/tools/inheritance-calculator` },
          ],
        }}
      />
      <section className="bg-background px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span>Tools</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-foreground">{copy.crumb}</span>
          </nav>
          <div className="flex max-w-3xl flex-col gap-5">
            <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">{copy.title}</h1>
            <p className="text-lg leading-relaxed text-muted-foreground">{copy.lead}</p>
          </div>
          <InheritanceCalculator />
        </div>
      </section>
      <SiteSection className="pt-0 md:pt-0">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{copy.exampleTitle}</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">{copy.exampleIntro}</p>
            <ul className="mt-2 flex flex-col gap-2">
              {copy.exampleLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex items-center gap-1.5 text-base font-medium text-primary underline-offset-4 hover:underline">
                    {link.label}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ol className="flex flex-col lg:col-span-7">
            {copy.exampleSteps.map((step, index) => (
              <li key={step} className="flex gap-5 border-t border-border py-5 last:border-b">
                <span className="text-sm font-medium tabular-nums text-primary">0{index + 1}</span>
                <p className="text-lg leading-relaxed text-foreground">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </SiteSection>
      <SiteFaq tone="background" title={copy.faqTitle} items={copy.faqs} />
    </>
  );
};

export default InheritancePage;
