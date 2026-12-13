'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUp, BookOpen, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import SectionHeading from '../../../_components/site-kit/section-heading';
import { ANSWER_DEMO_COPY, DEMO_ANSWERS } from './home-answer-demo.copy';
import { useHomeAnswerDemo } from './use-home-answer-demo';

const HomeAnswerDemo = () => {
  const { active, visibleAnswer, isTyping, question, setQuestion, selectQuestion, submitQuestion } = useHomeAnswerDemo();

  return (
    <section className="bg-primary-dark px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading tone="dark" eyebrow={ANSWER_DEMO_COPY.eyebrow} title={ANSWER_DEMO_COPY.title} description={ANSWER_DEMO_COPY.lead} />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="overflow-hidden rounded-xl bg-background"
        >
          <div className="flex gap-1 overflow-x-auto border-b border-border px-3 pt-3 md:px-5" role="tablist" aria-label="Example questions">
            {DEMO_ANSWERS.map((item) => {
              const isActive = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectQuestion(item.id)}
                  className={cn('relative shrink-0 rounded-t-md px-4 pb-3 pt-2 text-left text-sm transition-colors', {
                    'font-medium text-foreground': isActive,
                    'text-muted-foreground hover:bg-secondary': !isActive,
                  })}
                >
                  {item.question}
                  {isActive && <motion.span layoutId="demo-tab" className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-12">
            <div className="p-6 md:col-span-7 md:p-10">
              <p className="min-h-[9rem] text-xl leading-relaxed tracking-tight text-foreground md:text-2xl" aria-live="polite">
                {visibleAnswer}
                {isTyping ? (
                  <span className="ml-1 inline-block h-6 w-0.5 translate-y-1 animate-pulse bg-primary" aria-hidden />
                ) : (
                  <span className="ml-2 inline-flex translate-y-[-2px] items-center gap-1 rounded-md bg-primary/10 px-2 py-0.5 align-middle text-sm font-semibold text-primary">
                    <BookOpen className="h-3.5 w-3.5" />
                    {active.section}
                  </span>
                )}
              </p>
            </div>

            <div className="border-t border-border bg-surface p-6 md:col-span-5 md:border-l md:border-t-0 md:p-10">
              <AnimatePresence mode="wait">
                <motion.article
                  key={active.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: isTyping ? 0.4 : 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="flex h-full flex-col"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{ANSWER_DEMO_COPY.sourceLabel}</p>
                  <p className="mt-4 text-sm text-muted-foreground">{active.act}</p>
                  <h3 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">{active.section}</h3>
                  <p className="mt-1 text-base font-medium text-foreground">{active.sectionHeading}</p>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">{active.sectionSummary}</p>
                  <Link href={active.citationHref} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline">
                    {ANSWER_DEMO_COPY.readSection}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              submitQuestion();
            }}
            className="border-t border-border bg-background px-3 py-2.5 md:px-4"
          >
            <div className="flex items-center gap-2.5 rounded-xl border border-border bg-secondary/60 p-1 pl-3.5 transition-colors focus-within:border-primary/50 focus-within:bg-background focus-within:ring-2 focus-within:ring-ring/30">
              <Sparkles className="h-4 w-4 shrink-0 text-primary" />
              <label htmlFor="home-demo-question" className="sr-only">{ANSWER_DEMO_COPY.inputLabel}</label>
              <input
                id="home-demo-question"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder={ANSWER_DEMO_COPY.inputPlaceholder}
                className="h-9 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <Button type="submit" size="sm" disabled={!question.trim()} className="disabled:opacity-40">
                {ANSWER_DEMO_COPY.send}
                <ArrowUp />
              </Button>
            </div>
          </form>
        </motion.div>

        <p className="mt-5 text-center text-xs text-primary-foreground/60">{ANSWER_DEMO_COPY.disclaimer}</p>
      </div>
    </section>
  );
};

export default HomeAnswerDemo;
