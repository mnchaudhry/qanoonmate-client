"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import SectionHeading from "../../section-heading";
import { reveal } from "../../site-kit.utils";
import SiteSection from "../../site-section";
import type { ActKeySectionsProps } from "../act-page.types";

const ActKeySections = ({ tone = "background", eyebrow, title, description, sections, linkLabel, askCard }: ActKeySectionsProps) => (
  <SiteSection id="key-sections" tone={tone}>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {sections.map((section, index) => (
        <motion.div key={section.href} {...reveal(index * 0.04)}>
          <Link href={section.href} className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-background p-6 transition-colors hover:border-primary/30 hover:bg-primary/[0.03]">
            <div className="flex items-start justify-between gap-3">
              <span className="text-3xl font-semibold tracking-tight text-primary">{section.number}</span>
              <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground">{section.chapter}</span>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-foreground">{section.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{section.summary}</p>
            </div>
            {section.punishment && (
              <div className="rounded-xl bg-secondary/70 px-3.5 py-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Punishment</p>
                <p className="mt-1 text-sm font-medium text-foreground">{section.punishment}</p>
              </div>
            )}
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              {linkLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </motion.div>
      ))}
      <motion.div {...reveal(sections.length * 0.04)}>
        <Link href={askCard.link.href} className="group flex h-full flex-col justify-between gap-8 rounded-2xl bg-primary-dark p-6 transition-opacity hover:opacity-95">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-semibold tracking-tight text-primary-foreground">{askCard.title}</h3>
            <p className="text-sm leading-relaxed text-primary-foreground/70">{askCard.body}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-accent">
            {askCard.link.label}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </motion.div>
    </div>
  </SiteSection>
);

export default ActKeySections;
