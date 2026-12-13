"use client";

import { usePathname } from "next/navigation";

export const useBreadcrumbs = () => {
const pathname = usePathname();
  return { pathname };
};
