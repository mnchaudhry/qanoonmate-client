import { Scale } from 'lucide-react';
import type { ClosingQuestion } from '../site-closing.types';

const QuestionCard = ({ item }: { item: ClosingQuestion }) => (
  <figure className="flex w-64 shrink-0 flex-col justify-between gap-6 rounded-3xl border border-border bg-background p-5 md:w-72">
    <blockquote className="text-base font-medium leading-snug text-foreground">{item.question}</blockquote>
    <figcaption className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
      <Scale className="h-3.5 w-3.5" aria-hidden />
      {item.law}
    </figcaption>
  </figure>
);

export default QuestionCard;
