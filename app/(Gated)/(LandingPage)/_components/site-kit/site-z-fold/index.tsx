"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import RichText from "../rich-text";
import SectionHeading from "../section-heading";
import { SITE_ICONS } from "../site-kit.constants";
import type { SiteZFoldProps } from "../site-kit.types";
import { reveal, richTextKey } from "../site-kit.utils";
import SiteSection from "../site-section";

const SiteZFold = ({ id, tone = "background", eyebrow, title, description, rows, footerLink }: SiteZFoldProps) => (
  <SiteSection id={id} tone={tone}>
    <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
    <div className="flex flex-col gap-16 md:mt-4 md:gap-28">
      {rows.map((row, index) => {
        const Icon = row.icon ? SITE_ICONS[row.icon] : null;
        const isEven = index % 2 === 1;
        return (
          <article key={row.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-16">
            <motion.div {...reveal()} className={cn("relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-secondary md:col-span-6", { "md:order-2": isEven })}>
              <Image src={row.image.src} alt={row.image.alt} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
              {row.label && (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-background px-3.5 py-2 text-sm font-medium text-foreground">
                  {Icon && <Icon className="h-4 w-4 text-primary" />}
                  {row.label}
                </span>
              )}
            </motion.div>
            <motion.div {...reveal(0.1)} className={cn("md:col-span-6", { "md:order-1": isEven })}>
              <h3 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{row.title}</h3>
              <div className="mt-4 space-y-3 text-base leading-relaxed text-muted-foreground">
                {row.paragraphs.map((paragraph) => (
                  <p key={richTextKey(paragraph)}>
                    <RichText value={paragraph} />
                  </p>
                ))}
              </div>
              {row.points && row.points.length > 0 && (
                <ul className="mt-5 flex flex-col gap-2.5">
                  {row.points.map((point) => (
                    <li key={richTextKey(point)} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>
                        <RichText value={point} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {row.link && (
                <Link href={row.link.href} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline">
                  {row.link.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </motion.div>
          </article>
        );
      })}
    </div>
    {footerLink && (
      <motion.div {...reveal()} className="mt-16 flex justify-center md:mt-24">
        <Button variant="outline" asChild>
          <Link href={footerLink.href}>
            {footerLink.label}
            <ArrowRight />
          </Link>
        </Button>
      </motion.div>
    )}
  </SiteSection>
);

export default SiteZFold;
