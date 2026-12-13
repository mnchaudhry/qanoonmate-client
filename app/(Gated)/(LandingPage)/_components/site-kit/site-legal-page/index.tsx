import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { SiteLegalPageProps } from "./site-legal-page.types";

const SiteLegalPage = ({ crumb, title, updated, intro, sections, contactLine }: SiteLegalPageProps) => (
  <section className="bg-background px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
    <div className="mx-auto flex max-w-6xl flex-col gap-12">
      <div className="flex flex-col gap-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-foreground">{crumb}</span>
        </nav>
        <h1 className="text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl">{title}</h1>
        <p className="text-sm text-muted-foreground">Last updated {updated}</p>
      </div>
      <div className="grid gap-12 lg:grid-cols-12">
        <nav aria-label="Contents" className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 flex flex-col gap-2.5 text-sm">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="flex gap-2 text-muted-foreground transition-colors hover:text-foreground">
                  <span className="tabular-nums text-primary">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="flex max-w-3xl flex-col gap-10 lg:col-span-9">
          <p className="text-xl leading-relaxed text-foreground">{intro}</p>
          {sections.map((section, index) => (
            <div key={section.id} id={section.id} className="flex scroll-mt-28 flex-col gap-3 border-t border-border pt-8">
              <h2 className="text-2xl font-medium tracking-tight text-foreground">
                <span className="mr-2 text-primary">{index + 1}.</span>
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              {section.items ? (
                <ul className="flex list-disc flex-col gap-2 pl-5 text-lg leading-relaxed text-muted-foreground marker:text-primary">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
          <p className="rounded-3xl bg-secondary p-6 text-lg leading-relaxed text-foreground">
            {contactLine}{" "}
            <Link href="/contact" className="font-medium text-primary underline-offset-4 hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default SiteLegalPage;
