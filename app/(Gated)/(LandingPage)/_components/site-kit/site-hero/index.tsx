"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Button } from "@/components/ui/button";
import type { SiteHeroProps } from "../site-kit.types";
import { reveal } from "../site-kit.utils";

const SiteHero = ({ breadcrumbs, title, lead, note, primary, secondary, image, example }: SiteHeroProps) => (
  <section className="bg-background px-4 pb-24 pt-28 md:px-6 md:pb-36 md:pt-32">
    <div className="mx-auto max-w-6xl">
      <motion.div {...reveal()}>
        <nav aria-label="Breadcrumb">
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
        </nav>
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <h1 className="max-w-xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">{title}</h1>
            <div className="flex max-w-lg flex-col gap-3">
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
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-secondary">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 480px, 100vw" className="object-cover object-[center_30%]" />
          </div>
        </div>
      </motion.div>
      {example && (
        <motion.div {...reveal(0.1)} className="mt-16 overflow-hidden rounded-xl border border-border md:mt-20">
          <div className="grid md:grid-cols-2">
            <div className="flex flex-col justify-between gap-8 border-b border-border p-6 md:border-b-0 md:border-r md:p-10">
              <p className="text-balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{example.question}</p>
              <Link href={example.source.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline">
                {example.source.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="flex flex-col gap-4 p-6 md:p-10">
              {example.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  </section>
);

export default SiteHero;
