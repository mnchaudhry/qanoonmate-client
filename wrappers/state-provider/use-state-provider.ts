"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { setupInterceptors } from "@/store/api/interceptors";
import store from "@/store/store";
import { STATE_GATED_ROUTE_PREFIXES } from "./state-provider.constants";

export const useStateProvider = () => {
  const pathname = usePathname() ?? "";
  const waitsForStoredState = STATE_GATED_ROUTE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  useEffect(() => {
    setupInterceptors(store);
  }, []);

  return { waitsForStoredState };
};
