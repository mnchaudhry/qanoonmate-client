import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SiteLink } from "../../../site-links/site-links.types";
import { NAV_ITEM_ICON_NAMES } from "../../site-navbar.constants";
import { NAV_ITEM_ICONS } from "../nav-menu-panel.constants";

const NavMenuItem = ({ link, isActive, onActivate, onNavigate }: { link: SiteLink; isActive: boolean; onActivate: () => void; onNavigate: (label: string, href: string) => void }) => {
  const Icon = NAV_ITEM_ICONS[NAV_ITEM_ICON_NAMES[link.href] ?? ""] ?? ArrowUpRight;

  return (
    <li>
      <Link
        href={link.href}
        onMouseEnter={onActivate}
        onFocus={onActivate}
        onClick={() => onNavigate(link.label, link.href)}
        className={cn("flex items-center gap-3 rounded-xl p-2 transition-colors duration-200", { "bg-secondary": isActive })}
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-primary">
          <Icon className="size-4" aria-hidden />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-medium text-foreground">{link.label}</span>
          {link.description ? <span className="truncate text-xs text-muted-foreground">{link.description}</span> : null}
        </span>
      </Link>
    </li>
  );
};

export default NavMenuItem;
