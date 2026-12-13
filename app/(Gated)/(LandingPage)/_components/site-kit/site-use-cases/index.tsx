"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SectionHeading from "../section-heading";
import type { SiteUseCase, SiteUseCasesProps } from "../site-kit.types";
import { reveal } from "../site-kit.utils";
import SiteSection from "../site-section";
import { useSiteUseCases } from "./use-site-use-cases";

const cardKey = (item: SiteUseCase) => `${item.title}-${item.href}`;

const SiteUseCases = ({ tone = "background", eyebrow, title, description, items, linkLabel, carousel = false }: SiteUseCasesProps) => {
  const { scrollerRef, canPrev, canNext, scrollPrev, scrollNext } = useSiteUseCases();

  return (
    <SiteSection tone={tone}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} tone={tone} />
      {carousel ? (
        <div>
          <div className="mb-5 flex justify-end gap-2">
            <Button type="button" variant="outline" size="icon" aria-label="Previous" disabled={!canPrev} onClick={scrollPrev}>
              <ChevronLeft />
            </Button>
            <Button type="button" variant="outline" size="icon" aria-label="Next" disabled={!canNext} onClick={scrollNext}>
              <ChevronRight />
            </Button>
          </div>
          <div ref={scrollerRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item) => (
              <Link
                key={cardKey(item)}
                href={item.href}
                data-card
                className="group relative flex aspect-[3/4] w-[17.5rem] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-secondary"
              >
                <Image src={item.image.src} alt={item.image.alt} fill sizes="280px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="relative flex flex-col bg-primary-dark/80 p-5">
                  <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
                  <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100">
                    <div className="overflow-hidden">
                      <p className="pt-2 text-sm leading-relaxed text-white/85">{item.body}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-white">
                        {linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <motion.div key={cardKey(item)} {...reveal(index * 0.08)}>
              <Link href={item.href} className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl bg-secondary">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="relative flex flex-col gap-2 p-5">
                  <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-white/80">{item.body}</p>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-white">
                    {linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </SiteSection>
  );
};

export default SiteUseCases;
