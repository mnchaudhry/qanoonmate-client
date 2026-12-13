"use client";

import { useAnalyticsProvider } from "./use-analytics-provider";

export default function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const { pathname } = useAnalyticsProvider();


  return <>{children}</>;
}
