"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { SiteCtaProps } from "../site-kit.types";
import { reveal } from "../site-kit.utils";
import { useSiteCta } from "./use-site-cta";

const SiteCta = ({ title, body, primary, secondary, image, analyticsSection }: SiteCtaProps) => {
  const { onClick } = useSiteCta(analyticsSection);

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2">
      <div className="relative flex min-h-[28rem] items-center md:min-h-[36rem]">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-primary-dark/55" />
        <motion.div {...reveal()} className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-24 md:px-6 md:py-36">
          <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h2>
          <p className="max-w-lg text-base leading-relaxed text-white/80 md:text-lg">{body}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href={primary.href} onClick={() => onClick(primary.label, primary.href)}>
                {primary.label}
                <ArrowRight />
              </Link>
            </Button>
            {secondary && (
              <Button size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10" asChild>
                <Link href={secondary.href} onClick={() => onClick(secondary.label, secondary.href)}>
                  {secondary.label}
                </Link>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SiteCta;
