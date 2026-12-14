import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CompareContent } from "../../../_content/compare.types";
import { assetUrl } from "@/lib/assets";

const CompareHero = ({ content }: { content: CompareContent }) => (
  <section className="bg-background px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-36">
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span>Compare</span>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden />
        <span className="text-foreground">{content.hero.crumb}</span>
      </nav>
      <h1 className="max-w-4xl text-balance text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">{content.hero.title}</h1>
      <p className="max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">{content.hero.lead}</p>
      <div className="relative mt-6 grid w-full max-w-4xl gap-4 md:grid-cols-2">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-[var(--canvas)] p-8 text-left">
          <Image src={assetUrl("brand/logo.png")} alt="QanoonMate" width={1598} height={227} className="h-6 w-auto" />
          <p className="text-xl font-medium leading-snug tracking-tight text-foreground">{content.hero.oursLine}</p>
        </div>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-secondary p-8 text-left">
          <p className="text-xl font-semibold tracking-tight text-foreground">{content.competitor}</p>
          <p className="text-xl font-medium leading-snug tracking-tight text-muted-foreground">{content.hero.theirsLine}</p>
        </div>
        <span className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-background bg-foreground text-sm font-semibold text-background md:flex">
          vs
        </span>
      </div>
    </div>
  </section>
);

export default CompareHero;
