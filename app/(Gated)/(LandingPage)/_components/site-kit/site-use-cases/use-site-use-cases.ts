"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const EDGE = 4;

export const useSiteUseCases = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    setCanPrev(scroller.scrollLeft > EDGE);
    setCanNext(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - EDGE);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCard = useCallback((direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector("[data-card]");
    if (!scroller || !(card instanceof HTMLElement)) return;
    const styles = window.getComputedStyle(scroller);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
    scroller.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  }, []);

  return { scrollerRef, canPrev, canNext, scrollPrev: () => scrollByCard(-1), scrollNext: () => scrollByCard(1) };
};
