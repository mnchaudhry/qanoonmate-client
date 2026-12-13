import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { hydrateAuth } from "@/store/reducers/auth-slice";
import type { AppDispatch } from "@/store/store";
import { publicRoutes } from "./hydration-provider.constants";

export const useHydrationProvider = () => {
const dispatch = useDispatch<AppDispatch>();
const pathname = usePathname();
const _isPublic = publicRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
useEffect(() => {
    dispatch(hydrateAuth({ silent: true }));
  }, [dispatch]);
  return { dispatch, pathname, _isPublic };
};
