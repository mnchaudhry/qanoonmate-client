import { useEffect, useRef, useState } from "react";
import { BLOG_HUB_NAV_OFFSET_PX } from "./blog-hub-nav.constants";
import type { BlogHubNavItem } from "./blog-hub-nav.types";

export const useBlogHubNav = (items: BlogHubNavItem[]) => {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateActive = () => {
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= BLOG_HUB_NAV_OFFSET_PX) current = item.id;
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [items]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const activePill = scroller?.querySelector<HTMLElement>(`[data-nav-id="${activeId}"]`);
    if (!scroller || !activePill) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = activePill.offsetLeft - scroller.clientWidth / 2 + activePill.clientWidth / 2;
    scroller.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
  }, [activeId]);

  return { activeId, scrollerRef };
};
