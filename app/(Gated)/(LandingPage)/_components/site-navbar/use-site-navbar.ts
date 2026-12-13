"use client";

import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { useStateContext } from "@/context/use-state-context";
import { useAnalytics } from "@/hooks/use-analytics";
import { ReleaseChannel, UserRole } from "@/lib/enums";
import type { RootState } from "@/store/store";
import type { SiteNavMenu } from "../site-links/site-links.types";

const matches = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export const useSiteNavbar = () => {
  const pathname = usePathname();
  const { isScrolled } = useStateContext();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { trackNavigation, trackCTA } = useAnalytics();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isBeta = user?.releaseChannel === ReleaseChannel.BETA;
  const isAdmin = user?.role === UserRole.ADMIN;

  const isLinkActive = useCallback((href: string) => matches(pathname, href), [pathname]);

  const isMenuActive = useCallback(
    (menu: SiteNavMenu) =>
      matches(pathname, menu.hubHref) || menu.columns.some((column) => (column.href && matches(pathname, column.href)) || column.links.some((link) => matches(pathname, link.href))),
    [pathname],
  );

  const toggleMobile = useCallback(() => setMobileOpen((open) => !open), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const onNavigate = useCallback(
    (label: string, destination: string, options?: { isMobile?: boolean; isSubLink?: boolean }) => {
      trackNavigation({ label, destination, ...options });
    },
    [trackNavigation],
  );

  const onAction = useCallback(
    (ctaName: string, destination: string, section = "navbar") => {
      trackCTA({ section, ctaName, destination });
    },
    [trackCTA],
  );

  return { isScrolled, isAuthenticated, user, isBeta, isAdmin, mobileOpen, toggleMobile, closeMobile, isLinkActive, isMenuActive, onNavigate, onAction };
};
