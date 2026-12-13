import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAV_ACTIONS, NAV_LINKS, NAV_MENUS } from "../../site-links/site-links.copy";
import { useMobileNav } from "./use-mobile-nav";

interface MobileNavProps {
  open: boolean;
  reduceMotion: boolean;
  isLinkActive: (href: string) => boolean;
  showSignIn: boolean;
  onNavigate: (label: string, href: string) => void;
}

const MobileNav = ({ open, reduceMotion, isLinkActive, showSignIn, onNavigate }: MobileNavProps) => {
  const { openMenuId, toggleMenu } = useMobileNav();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-nav"
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
          transition={{ duration: reduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-0 bottom-0 top-16 z-[70] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <nav className="flex min-h-full flex-col gap-1 px-4 pb-10 pt-4" aria-label="Mobile">
            {NAV_MENUS.map((menu) => {
              const isOpen = openMenuId === menu.id;
              return (
                <div key={menu.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-2xl px-3.5 py-3.5 text-base font-medium hover:bg-secondary"
                    aria-expanded={isOpen}
                    onClick={() => toggleMenu(menu.id)}
                  >
                    {menu.label}
                    <ChevronDown className={cn("size-4 text-muted-foreground transition-transform", { "rotate-180": isOpen })} aria-hidden />
                  </button>
                  {isOpen ? (
                    <div className="mb-2 ml-3 flex flex-col gap-3 border-l border-border py-1 pl-3">
                      {menu.columns.map((column) => (
                        <div key={column.title}>
                          <p className="px-2 pt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{column.title}</p>
                          <ul className="mt-1">
                            {column.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className={cn("block rounded-xl px-2 py-2 text-sm font-medium hover:bg-secondary", { "bg-secondary": isLinkActive(link.href) })}
                                  onClick={() => onNavigate(link.label, link.href)}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href={menu.allLink.href} className="px-2 py-1.5 text-sm font-medium text-primary" onClick={() => onNavigate(menu.allLink.label, menu.allLink.href)}>
                        {menu.allLink.label}
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn("rounded-2xl px-3.5 py-3.5 text-base font-medium hover:bg-secondary", { "bg-secondary": isLinkActive(link.href) })}
                onClick={() => onNavigate(link.label, link.href)}
              >
                {link.label}
              </Link>
            ))}
            {showSignIn ? (
              <div className="mt-auto border-t border-border pt-5 sm:hidden">
                <Button variant="outline" asChild className="w-full">
                  <Link href={NAV_ACTIONS.signIn.href} onClick={() => onNavigate(NAV_ACTIONS.signIn.label, NAV_ACTIONS.signIn.href)}>
                    {NAV_ACTIONS.signIn.label}
                  </Link>
                </Button>
              </div>
            ) : null}
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default MobileNav;
