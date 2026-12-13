import { ChevronRight } from "lucide-react";
import Link from "next/link";
import StructuredData from "@/components/structured-data";
import SiteFaq from "../../../../_components/site-kit/site-faq";
import { toFaqStructuredData } from "../../../../_components/site-kit/site-faq/site-faq.utils";
import { SALARY_TAX_COPY } from "./salary-tax.copy";
import TaxCalculator from "./tax-calculator";
import TaxExample from "./tax-example";
import TaxSlabTable from "./tax-slab-table";

const SalaryTaxPage = () => {
  const [home, tools] = SALARY_TAX_COPY.breadcrumbs;

  return (
    <>
      <StructuredData data={toFaqStructuredData(SALARY_TAX_COPY.faqs)} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: (process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "") },
            { "@type": "ListItem", position: 2, name: SALARY_TAX_COPY.crumb, item: `${(process.env.NEXT_PUBLIC_BASE_URL || "https://qanoonmate.com").replace(/\/$/, "")}/tools/salary-tax-calculator` },
          ],
        }}
      />
      <section className="bg-background px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href={home.href} className="transition-colors hover:text-foreground">
              {home.label}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span>{tools.label}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-foreground">{SALARY_TAX_COPY.crumb}</span>
          </nav>
          <div className="flex max-w-3xl flex-col gap-5">
            <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">{SALARY_TAX_COPY.title}</h1>
            <p className="text-lg leading-relaxed text-muted-foreground">{SALARY_TAX_COPY.lead}</p>
          </div>
          <TaxCalculator />
        </div>
      </section>
      <TaxSlabTable />
      <TaxExample />
      <SiteFaq tone="background" title={SALARY_TAX_COPY.faqTitle} items={SALARY_TAX_COPY.faqs} />
    </>
  );
};

export default SalaryTaxPage;
