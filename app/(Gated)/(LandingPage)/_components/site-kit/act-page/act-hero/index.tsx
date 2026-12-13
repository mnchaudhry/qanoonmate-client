"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import { reveal } from "../../site-kit.utils";
import type { ActHeroProps } from "../act-page.types";

const ActHero = ({ breadcrumbs, badge, title, lead, note, primary, secondary, quickLinksLabel, quickLinks, image, facts }: ActHeroProps) => (
  <section className="bg-background px-4 pb-24 pt-28 md:px-6 md:pb-32 md:pt-32">
    <div className="mx-auto max-w-6xl">
      <motion.nav {...reveal()} aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          {breadcrumbs.map((crumb, index) => (
            <Fragment key={crumb.href}>
              {index > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5" />}
              <li>
                {index === breadcrumbs.length - 1 ? (
                  <span aria-current="page" className="text-foreground">
                    {crumb.label}
                  </span>
                ) : (
                  <Link href={crumb.href} className="hover:text-foreground">
                    {crumb.label}
                  </Link>
                )}
              </li>
            </Fragment>
          ))}
        </ol>
      </motion.nav>

      <div className="mt-10 grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <motion.div {...reveal(0.05)} className="flex flex-col gap-6">
          <span className="w-fit rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">{badge}</span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">{title}</h1>
          <div className="flex max-w-xl flex-col gap-3">
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{lead}</p>
            {note && <p className="text-base leading-relaxed text-muted-foreground">{note}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href={primary.href}>
                {primary.label}
                <ArrowRight />
              </Link>
            </Button>
            {secondary && (
              <Button size="lg" variant="outline" asChild>
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
          <div className="flex flex-col gap-3 border-t border-border pt-6">
            <p className="text-sm font-medium text-muted-foreground">{quickLinksLabel}</p>
            <ul className="flex flex-wrap gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-primary/5 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div {...reveal(0.12)} className="relative pb-24 sm:pb-20">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-secondary">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
          <dl className="absolute inset-x-4 bottom-0 grid grid-cols-2 gap-x-6 gap-y-4 rounded-2xl border border-border bg-background p-5 sm:inset-x-8 sm:grid-cols-3 sm:p-6">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-1">
                <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
                <dd className="text-sm font-semibold text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ActHero;
