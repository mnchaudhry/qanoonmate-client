"use client";

import { cn } from "@/lib/utils";
import { useBlogHubNav } from "./use-blog-hub-nav";
import type { BlogHubNavItem } from "./blog-hub-nav.types";

type BlogHubNavProps = {
  items: BlogHubNavItem[];
};

const BlogHubNav = ({ items }: BlogHubNavProps) => {
  const { activeId, scrollerRef } = useBlogHubNav(items);

  return (
    <nav aria-label="Blog categories" className="sticky top-16 z-30 border-y border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div ref={scrollerRef} className="flex items-center gap-2 overflow-x-auto py-3 [scrollbar-width:none] lg:justify-center [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-nav-id={item.id}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                  isActive ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:bg-secondary",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BlogHubNav;
