"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { flush, initGlobalErrorHandlers, startHeartbeat, trackPageView } from "@/utils/analytics";

export const useAnalyticsProvider = () => {
const pathname = usePathname();
useEffect(() => {
    initGlobalErrorHandlers();
    const stop = startHeartbeat();
    return () => {
      stop();
      void flush();
    };
  }, []);
useEffect(() => {
    if (pathname) {
      trackPageView(pathname);
    }
  }, [pathname]);
  return { pathname };
};
