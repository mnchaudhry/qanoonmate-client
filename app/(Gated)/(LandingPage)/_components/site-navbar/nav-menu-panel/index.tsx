"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { SiteNavMenu } from "../../site-links/site-links.types";
import { NAV_PRICING } from "./nav-menu-panel.constants";
import NavMenuItem from "./nav-menu-item";
import NavMenuPreview from "./nav-menu-preview";
import { useNavMenuPanel } from "./use-nav-menu-panel";

interface NavMenuPanelProps {
  menu: SiteNavMenu;
  onNavigate: (label: string, href: string) => void;
}

const NavMenuPanel = ({ menu, onNavigate }: NavMenuPanelProps) => {
  const panel = useNavMenuPanel(menu);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        {panel.featured.length > 0 && (
          <ul className="flex w-72 flex-col gap-0.5">
            {panel.featured.map((link) => (
              <NavMenuItem key={link.href} link={link} isActive={panel.activeHref === link.href} onActivate={() => panel.setActiveHref(link.href)} onNavigate={onNavigate} />
            ))}
          </ul>
        )}
        {panel.groups.map((group) => (
          <div key={group.title} className="flex w-48 flex-col gap-1 p-2">
            {group.href ? (
              <Link href={group.href} onClick={() => onNavigate(group.title, group.href ?? menu.hubHref)} className="mb-1 text-sm font-semibold text-foreground transition-colors hover:text-primary">
                {group.title}
              </Link>
            ) : (
              <p className="mb-1 text-sm font-semibold text-foreground">{group.title}</p>
            )}
            <ul className="flex flex-col">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} onClick={() => onNavigate(link.label, link.href)} className="block py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <NavMenuPreview item={panel.preview} onNavigate={onNavigate} />
      </div>
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-secondary py-1.5 pl-4 pr-1.5">
        <Link href={NAV_PRICING.href} onClick={() => onNavigate(NAV_PRICING.label, NAV_PRICING.href)} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          {NAV_PRICING.label}
        </Link>
        <Link
          href={menu.allLink.href}
          onClick={() => onNavigate(menu.allLink.label, menu.allLink.href)}
          className="group inline-flex shrink-0 items-center gap-1 rounded-xl bg-background px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
        >
          {menu.allLink.label}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </div>
  );
};

export default NavMenuPanel;
