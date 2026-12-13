import { ArrowRight } from "lucide-react";
import Link from "next/link";
import SiteSection from "../../../../../_components/site-kit/site-section";
import { SALARY_TAX_COPY } from "../salary-tax.copy";

const TaxExample = () => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-5">
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{SALARY_TAX_COPY.exampleTitle}</h2>
        <p className="text-lg leading-relaxed text-muted-foreground">{SALARY_TAX_COPY.exampleIntro}</p>
        <ul className="mt-2 flex flex-col gap-2">
          {SALARY_TAX_COPY.exampleLinks.map((link) => (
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
        {SALARY_TAX_COPY.exampleSteps.map((step, index) => (
          <li key={step} className="flex gap-5 border-t border-border py-5 last:border-b">
            <span className="text-sm font-medium tabular-nums text-primary">0{index + 1}</span>
            <p className="text-lg leading-relaxed text-foreground">{step}</p>
          </li>
        ))}
      </ol>
    </div>
  </SiteSection>
);

export default TaxExample;
