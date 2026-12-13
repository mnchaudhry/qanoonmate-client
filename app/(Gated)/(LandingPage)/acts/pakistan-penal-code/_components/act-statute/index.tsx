import { ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { SITE_HREFS } from "../../../../_components/site-links/site-links.constants";
import type { ActStatuteContent } from "./act-statute.types";

const ActStatute = ({ page }: { page: ActStatuteContent }) => (
  <article className="bg-background px-4 pb-24 pt-28 md:px-6 md:pb-36 md:pt-32">
    <div className="mx-auto max-w-3xl">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {page.breadcrumbs.map((crumb, index) => (
            <Fragment key={crumb.href}>
              {index > 0 ? <ChevronRight aria-hidden className="size-3.5" /> : null}
              <li>
                {index === page.breadcrumbs.length - 1 ? (
                  <span aria-current="page" className="text-foreground">
                    {crumb.label}
                  </span>
                ) : (
                  <Link href={crumb.href} className="underline-offset-4 hover:underline">
                    {crumb.label}
                  </Link>
                )}
              </li>
            </Fragment>
          ))}
        </ol>
      </nav>

      <p className="mt-16 text-sm font-medium text-muted-foreground">{page.year}</p>
      <h1 className="mt-3">
        <span className="block text-7xl font-semibold tracking-tight text-primary sm:text-8xl">{page.mark}</span>
        <span className="mt-4 block max-w-xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{page.heading}</span>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{page.lead}</p>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
        You can also start from the{" "}
        <Link href={SITE_HREFS.home} className="text-foreground underline-offset-4 hover:underline">
          home page
        </Link>{" "}
        and ask which section covers a situation. Then open that section and read it.
      </p>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{page.note}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href={page.primary.href}>{page.primary.label}</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={page.secondary.href}>{page.secondary.label}</Link>
        </Button>
      </div>

      <section className="mt-24" aria-labelledby="ppc-sections">
        <h2 id="ppc-sections" className="text-2xl font-semibold tracking-tight text-foreground">
          {page.sectionsTitle}
        </h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">{page.sectionsLead}</p>
        <ul className="mt-8 border-t border-border">
          {page.sections.map((section) => (
            <li key={section.href} className="border-b border-border">
              <Link
                href={section.href}
                className="-mx-3 flex items-center gap-6 rounded-xl px-3 py-5 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <span className="w-20 shrink-0 text-2xl font-semibold tracking-tight text-primary">{section.number}</span>
                <span className="min-w-0 flex-1 text-base text-foreground">{section.label}</span>
                <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
          {page.aside}{" "}
          <Link href={SITE_HREFS.crpc} className="text-foreground underline-offset-4 hover:underline">
            Read the Code of Criminal Procedure
          </Link>
          .
        </p>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          When the question is about your own case, take the section you read to a{" "}
          <Link href={SITE_HREFS.lawyers} className="text-foreground underline-offset-4 hover:underline">
            lawyer
          </Link>
          .
        </p>
      </section>

      <section className="mt-24" aria-labelledby="ppc-questions">
        <h2 id="ppc-questions" className="text-2xl font-semibold tracking-tight text-foreground">
          {page.questionsTitle}
        </h2>
        <dl className="mt-8 border-t border-border">
          {page.questions.map((item) => (
            <div key={item.question} className="border-b border-border py-5">
              <dt className="text-base font-medium text-foreground">{item.question}</dt>
              <dd className="mt-2 text-base leading-relaxed text-muted-foreground">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  </article>
);

export default ActStatute;
