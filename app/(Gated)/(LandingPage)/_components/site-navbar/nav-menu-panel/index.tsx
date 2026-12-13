import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SiteNavMenu } from "../../site-links/site-links.types";

interface NavMenuPanelProps {
  menu: SiteNavMenu;
  onNavigate: (label: string, href: string) => void;
}

const NavMenuPanel = ({ menu, onNavigate }: NavMenuPanelProps) => (
  <div className="flex flex-col">
    <div className={cn("grid gap-6 p-5", { "grid-cols-2": menu.columns.length === 2, "grid-cols-3": menu.columns.length >= 3 })}>
      {menu.columns.map((column) => (
        <div key={column.title} className="min-w-0">
          {column.href ? (
            <Link
              href={column.href}
              className="block px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground underline-offset-4 hover:underline"
              onClick={() => onNavigate(column.title, column.href ?? menu.hubHref)}
            >
              {column.title}
            </Link>
          ) : (
            <p className="px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{column.title}</p>
          )}
          <ul className="mt-3 flex flex-col gap-0.5">
            {column.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block rounded-xl px-2 py-2 transition-colors hover:bg-secondary" onClick={() => onNavigate(link.label, link.href)}>
                  <span className="block text-sm font-medium text-foreground">{link.label}</span>
                  {link.description ? <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{link.description}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-border px-7 py-3.5">
      <Link
        href={menu.allLink.href}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        onClick={() => onNavigate(menu.allLink.label, menu.allLink.href)}
      >
        {menu.allLink.label}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  </div>
);

export default NavMenuPanel;
