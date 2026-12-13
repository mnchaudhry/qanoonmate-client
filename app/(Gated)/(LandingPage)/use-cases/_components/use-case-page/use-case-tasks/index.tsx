import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import SiteSection from '../../../../_components/site-kit/site-section';
import type { UseCaseContent } from '../../../_content/use-cases.types';

const UseCaseTasks = ({ title, tasks }: { title: string; tasks: UseCaseContent['tasks'] }) => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="flex flex-col gap-12">
      <h2 className="max-w-2xl text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{title}</h2>
      <ol className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {tasks.map((task, index) => (
          <li key={task.title}>
            <Link href={task.link.href} className="group flex flex-col gap-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-secondary">
                <Image src={task.image.src} alt={task.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background text-sm font-medium text-foreground">{index + 1}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-medium tracking-tight text-foreground">{task.title}</h3>
                <p className="max-w-md text-base leading-relaxed text-muted-foreground">{task.body}</p>
                <span className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  {task.link.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  </SiteSection>
);

export default UseCaseTasks;
