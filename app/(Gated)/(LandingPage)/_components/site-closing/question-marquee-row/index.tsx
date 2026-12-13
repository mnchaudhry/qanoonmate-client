'use client';

import { motion } from 'framer-motion';
import QuestionCard from '../question-card';
import type { ClosingQuestion } from '../site-closing.types';
import { useQuestionMarqueeRow } from './use-question-marquee-row';

const QuestionMarqueeRow = ({ items, reverse = false }: { items: ClosingQuestion[]; reverse?: boolean }) => {
  const { animate, transition } = useQuestionMarqueeRow(reverse);

  return (
    <motion.div className="flex w-max gap-4" animate={animate} transition={transition}>
      {[...items, ...items].map((item, index) => (
        <QuestionCard key={`${item.question}-${index}`} item={item} />
      ))}
    </motion.div>
  );
};

export default QuestionMarqueeRow;
