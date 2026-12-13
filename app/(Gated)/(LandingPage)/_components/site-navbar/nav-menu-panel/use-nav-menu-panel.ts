"use client";

import { useMemo, useState } from "react";
import type { SiteNavMenu } from "../../site-links/site-links.types";
import { NAV_MENU_DEFAULT_PREVIEW, NAV_PREVIEW_IMAGES } from "./nav-menu-panel.constants";
import type { NavMenuPreviewItem } from "./nav-menu-panel.types";

export const useNavMenuPanel = (menu: SiteNavMenu) => {
  const featured = useMemo(() => menu.columns.filter((column) => column.links.some((link) => link.description)).flatMap((column) => column.links), [menu]);
  const groups = useMemo(() => menu.columns.filter((column) => !column.links.some((link) => link.description)), [menu]);
  const [activeHref, setActiveHref] = useState<string | null>(featured[0]?.href ?? null);

  const preview = useMemo<NavMenuPreviewItem>(() => {
    const link = featured.find((item) => item.href === activeHref);
    if (link) return { key: link.href, href: link.href, image: NAV_PREVIEW_IMAGES[link.href] ?? NAV_MENU_DEFAULT_PREVIEW[menu.id]?.image ?? "", title: link.label, body: link.description ?? "" };
    const fallback = NAV_MENU_DEFAULT_PREVIEW[menu.id];
    return { key: menu.id, href: menu.hubHref, image: fallback?.image ?? "", title: fallback?.title ?? menu.label, body: fallback?.body ?? "" };
  }, [activeHref, featured, menu]);

  return { featured, groups, activeHref, setActiveHref, preview };
};
