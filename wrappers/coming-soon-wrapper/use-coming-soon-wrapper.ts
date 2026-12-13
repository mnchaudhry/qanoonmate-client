"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

export const useComingSoonWrapper = () => {
const user = useSelector((s: RootState) => s.auth.user as any);
  return { user };
};
