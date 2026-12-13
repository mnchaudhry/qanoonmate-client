import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { NAV_ACTIONS, NAV_LINKS, NAV_MENUS } from "../../site-links/site-links.copy";
import { useMobileNav } from "./use-mobile-nav";

interface MobileNavProps {
  isLinkActive: (href: string) => boolean;
  showSignIn: boolean;
  onNavigate: (label: string, href: string) => void;
}

const MobileNav = ({ isLinkActive, showSignIn, onNavigate }: MobileNavProps) => {
  const { openMenuId, toggleMenu } = useMobileNav();

  return (
    <div className="absolute inset-x-0 top-full max-h-[calc(100vh-80px)] overflow-y-auto border-t border-border bg-background lg:hidden">
      <div className="flex flex-col gap-1 p-3">
        {NAV_MENUS.map((menu) => {
          const isOpen = openMenuId === menu.id;
          return (
            <div key={menu.id}>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium hover:bg-secondary"
                aria-expanded={isOpen}
                onClick={() => toggleMenu(menu.id)}
              >
                {menu.label}
                <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", { "rotate-180": isOpen })} />
              </button>
              {isOpen && (
                <div className="space-y-3 px-3 pb-3 pt-1">
                  {menu.columns.map((column) => (
                    <div key={column.title}>
                      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">{column.title}</p>
                      <ul>
                        {column.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className={cn("block rounded-md px-2 py-2 text-sm hover:bg-secondary", { "bg-secondary": isLinkActive(link.href) })}
                              onClick={() => onNavigate(link.label, link.href)}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link href={menu.allLink.href} className="block px-2 text-sm font-medium text-primary" onClick={() => onNavigate(menu.allLink.label, menu.allLink.href)}>
                    {menu.allLink.label}
                  </Link>
                </div>
              )}
            </div>
          );
        })}
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn("rounded-md px-3 py-2.5 text-sm font-medium hover:bg-secondary", { "bg-secondary": isLinkActive(link.href) })}
            onClick={() => onNavigate(link.label, link.href)}
          >
            {link.label}
          </Link>
        ))}
        {showSignIn && (
          <Link
            href={NAV_ACTIONS.signIn.href}
            className="mt-2 rounded-md border border-border px-3 py-2.5 text-center text-sm font-medium hover:bg-secondary sm:hidden"
            onClick={() => onNavigate(NAV_ACTIONS.signIn.label, NAV_ACTIONS.signIn.href)}
          >
            {NAV_ACTIONS.signIn.label}
          </Link>
        )}
      </div>
    </div>
  );
};

export default MobileNav;
