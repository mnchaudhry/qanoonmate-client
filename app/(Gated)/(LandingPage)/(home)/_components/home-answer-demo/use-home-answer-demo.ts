'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useReducedMotion } from 'framer-motion';
import { useAnalytics } from '@/hooks/use-analytics';
import { DEMO_CHAT_HREF, DEMO_WORD_INTERVAL_MS } from './home-answer-demo.constants';
import { DEMO_ANSWERS } from './home-answer-demo.copy';

export const useHomeAnswerDemo = () => {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const { trackChatbotDemoQuery } = useAnalytics();
  const [activeId, setActiveId] = useState(DEMO_ANSWERS[0].id);
  const [shownWords, setShownWords] = useState(0);
  const [question, setQuestion] = useState('');

  const active = useMemo(() => DEMO_ANSWERS.find((item) => item.id === activeId) ?? DEMO_ANSWERS[0], [activeId]);
  const words = useMemo(() => active.answer.split(' '), [active]);
  const isTyping = shownWords < words.length;
  const visibleAnswer = words.slice(0, shownWords).join(' ');

  const selectQuestion = useCallback((id: string) => {
    setActiveId(id);
    setShownWords(0);
  }, []);

  const submitQuestion = useCallback(() => {
    const text = question.trim();
    if (!text) return;
    trackChatbotDemoQuery({ queryLength: text.length, redirectedToChat: true });
    router.push(`${DEMO_CHAT_HREF}?${new URLSearchParams({ message: text }).toString()}`);
  }, [question, router, trackChatbotDemoQuery]);

  useEffect(() => {
    if (reduceMotion) {
      setShownWords(words.length);
      return;
    }
    if (!isTyping) return;
    const timer = setTimeout(() => setShownWords((count) => count + 1), DEMO_WORD_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [isTyping, reduceMotion, words.length, shownWords]);

  return { active, visibleAnswer, isTyping, question, setQuestion, selectQuestion, submitQuestion };
};
