"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { posthog } from "@/lib/posthog";

export const usePostHogPageViewTracker = () => {
const pathname = usePathname();
const searchParams = useSearchParams();
useEffect(() => {
    if (pathname && typeof window !== "undefined") {
      let url = window.origin + pathname;
      const searchString = searchParams?.toString();
      if (searchString) {
        url = `${url}?${searchString}`;
      }

      posthog.capture("$pageview", { $current_url: url, path: pathname });
    }
  }, [pathname, searchParams]);
  return { pathname, searchParams };
};
