"use client";

import { useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useAnalytics } from "@/hooks/use-analytics";
import { ReleaseChannel, UserRole } from "@/lib/enums";
import type { RootState } from "@/store/store";
import { NAV_MENUS } from "../site-links/site-links.copy";
import type { SiteNavMenu } from "../site-links/site-links.types";
import { NAV_CLOSE_DELAY_MS, NAV_HOVER_CLICK_GRACE_MS, NAV_SCROLL_CLOSE_PX } from "./site-navbar.constants";

const matches = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

export const useSiteNavbar = () => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { trackNavigation, trackCTA } = useAnalytics();
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedAt = useRef(0);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isBeta = user?.releaseChannel === ReleaseChannel.BETA;
  const isAdmin = user?.role === UserRole.ADMIN;

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeMenus = useCallback(() => {
    clearCloseTimer();
    setOpenMenuId(null);
  }, [clearCloseTimer]);

  const openOnHover = useCallback(
    (id: string) => {
      clearCloseTimer();
      hoverOpenedAt.current = Date.now();
      setOpenMenuId(id);
    },
    [clearCloseTimer],
  );

  const toggleMenu = useCallback(
    (id: string) => {
      clearCloseTimer();
      const justHovered = Date.now() - hoverOpenedAt.current < NAV_HOVER_CLICK_GRACE_MS;
      setOpenMenuId((current) => (current === id && !justHovered ? null : id));
    },
    [clearCloseTimer],
  );

  const keepMenusOpen = useCallback(() => clearCloseTimer(), [clearCloseTimer]);

  const scheduleCloseMenus = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpenMenuId(null), NAV_CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  const toggleMobile = useCallback(() => {
    closeMenus();
    setMobileOpen((open) => !open);
  }, [closeMenus]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const isLinkActive = useCallback((href: string) => matches(pathname, href), [pathname]);

  const isMenuActive = useCallback(
    (menu: SiteNavMenu) =>
      matches(pathname, menu.hubHref) || menu.columns.some((column) => (column.href && matches(pathname, column.href)) || column.links.some((link) => matches(pathname, link.href))),
    [pathname],
  );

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

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname.length === 0) return;
    setOpenMenuId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  useEffect(() => {
    if (!openMenuId) return;
    const startY = window.scrollY;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenus();
    };
    const onPointerDown = (event: MouseEvent) => {
      if (event.target instanceof Node && !wrapRef.current?.contains(event.target)) closeMenus();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > NAV_SCROLL_CLOSE_PX) closeMenus();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [openMenuId, closeMenus]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const onChange = () => {
      if (mediaQuery.matches) closeMenus();
    };
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [closeMenus]);

  const openMenu = NAV_MENUS.find((menu) => menu.id === openMenuId) ?? null;

  return { isScrolled,
    wrapRef,
    reduceMotion: Boolean(reduceMotion),
    isAuthenticated,
    user,
    isBeta,
    isAdmin,
    mobileOpen,
    openMenu,
    toggleMobile,
    closeMobile,
    openOnHover,
    toggleMenu,
    closeMenus,
    keepMenusOpen,
    scheduleCloseMenus,
    isLinkActive,
    isMenuActive,
    onNavigate,
    onAction,
  };
};
