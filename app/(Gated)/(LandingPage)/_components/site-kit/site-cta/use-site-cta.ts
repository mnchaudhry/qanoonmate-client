"use client";

import { useCallback } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

export const useSiteCta = (section: string) => {
  const { trackCTA } = useAnalytics();

  const onClick = useCallback(
    (ctaName: string, destination: string) => {
      trackCTA({ section, ctaName, destination });
    },
    [section, trackCTA],
  );

  return { onClick };
};
