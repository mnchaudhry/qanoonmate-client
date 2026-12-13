"use client";

import { useCallback } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

export const useSiteFooter = () => {
  const { trackCTA } = useAnalytics();
  const year = new Date().getFullYear();

  const onLinkClick = useCallback(
    (section: string, label: string, destination: string) => {
      trackCTA({ section: `footer_${section}`, ctaName: "footer_link", destination, buttonText: label });
    },
    [trackCTA],
  );

  return { year, onLinkClick };
};
