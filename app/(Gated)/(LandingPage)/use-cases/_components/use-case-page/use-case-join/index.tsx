import { ArrowRight, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { UseCaseContent } from '../../../_content/use-cases.types';

const UseCaseJoin = ({ join }: { join: UseCaseContent['join'] }) => (
  <section className="bg-background px-6 pb-24 md:px-10 md:pb-32">
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-primary-dark text-white lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-8 md:p-12">
        <p className="text-sm font-medium text-primary">{join.eyebrow}</p>
        <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter md:text-5xl">{join.title}</h2>
        <p className="text-lg leading-relaxed text-white/70">{join.body}</p>
        <ul className="flex flex-col gap-3">
          {join.points.map((point) => (
            <li key={point} className="flex gap-3 text-base text-white">
              <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
        <Button asChild className="mt-2 self-start">
          <Link href={join.cta.href}>
            {join.cta.label}
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <div className="relative min-h-72">
        <Image src={join.image.src} alt={join.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    </div>
  </section>
);

export default UseCaseJoin;
