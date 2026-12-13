import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SiteNavMenu } from "../../site-links/site-links.types";

interface NavMenuPanelProps {
  menu: SiteNavMenu;
  onNavigate: (label: string, href: string) => void;
}

const NavMenuPanel = ({ menu, onNavigate }: NavMenuPanelProps) => (
  <div className="w-[640px] p-2">
    <div className={cn("grid gap-2", { "grid-cols-2": menu.columns.length === 2, "grid-cols-3": menu.columns.length === 3 })}>
      {menu.columns.map((column) => (
        <div key={column.title} className="p-2">
          {column.href ? (
            <Link
              href={column.href}
              className="mb-2 block px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground underline-offset-4 hover:underline"
              onClick={() => onNavigate(column.title, column.href ?? menu.hubHref)}
            >
              {column.title}
            </Link>
          ) : (
            <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{column.title}</p>
          )}
          <ul className="space-y-0.5">
            {column.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="block rounded-md px-2 py-2 transition-colors hover:bg-secondary" onClick={() => onNavigate(link.label, link.href)}>
                  <span className="block text-sm font-medium text-foreground">{link.label}</span>
                  {link.description && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{link.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="mt-1 border-t border-border px-4 pb-2 pt-3">
      <Link
        href={menu.allLink.href}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        onClick={() => onNavigate(menu.allLink.label, menu.allLink.href)}
      >
        {menu.allLink.label}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  </div>
);

export default NavMenuPanel;
