"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";
import NotificationDropdown from "@/components/notification-dropdown";
import ProfileButton from "@/components/profile-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { NAV_ACTIONS, NAV_LINKS, NAV_MENUS } from "../site-links/site-links.copy";
import MobileNav from "./mobile-nav";
import NavMenuPanel from "./nav-menu-panel";
import NavMenuTrigger from "./nav-menu-trigger";
import { NAV_PANEL_ID } from "./site-navbar.constants";
import { useSiteNavbar } from "./use-site-navbar";

const SiteNavbar = () => {
  const nav = useSiteNavbar();

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      {nav.isBeta ? (
        <div className="hidden bg-primary px-4 py-2 text-center text-sm text-primary-foreground lg:block">
          <p>
            You are using the beta version of QanoonMate. Please report any issues to{" "}
            <a href="mailto:support@qanoonmate.com" className="underline">
              support@qanoonmate.com
            </a>
          </p>
        </div>
      ) : null}
      {nav.isAdmin ? (
        <div className="hidden bg-primary-dark px-4 py-2 text-center text-sm text-primary-foreground lg:block">
          <p>You are signed in as an admin.</p>
        </div>
      ) : null}
      <div ref={nav.wrapRef} className="relative z-50" onPointerEnter={nav.keepMenusOpen} onPointerLeave={nav.scheduleCloseMenus}>
        <div className={cn("border-b transition-colors duration-300", { "border-border bg-background/90 backdrop-blur-md": nav.isScrolled || nav.openMenu !== null, "border-transparent bg-background": !nav.isScrolled && nav.openMenu === null })}>
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-8 px-6 md:px-10">
            <Logo size="sm" className="h-6" containerClassName="sm:hidden" />
            <Logo size="md" className="h-6" containerClassName="hidden sm:flex" />
            <nav aria-label="Main" className="relative hidden items-center gap-0.5 lg:flex">
              {NAV_MENUS.map((menu) => (
                <NavMenuTrigger
                  key={menu.id}
                  label={menu.label}
                  isOpen={nav.openMenu?.id === menu.id}
                  isActive={nav.isMenuActive(menu)}
                  controlsId={NAV_PANEL_ID}
                  onHover={() => nav.openOnHover(menu.id)}
                  onClick={() => nav.toggleMenu(menu.id)}
                />
              ))}
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onPointerEnter={nav.closeMenus}
                  onClick={() => nav.onNavigate(link.label, link.href)}
                  className={cn("rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-secondary", { "bg-secondary": nav.isLinkActive(link.href) })}
                >
                  {link.label}
                </Link>
              ))}
              <AnimatePresence>
                {nav.openMenu ? (
                  <motion.div
                    key="panel"
                    id={NAV_PANEL_ID}
                    initial={nav.reduceMotion ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={nav.reduceMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: nav.reduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-full z-50 pt-2"
                  >
                    <div className="w-fit rounded-3xl border border-border bg-background p-2 shadow-md">
                      <NavMenuPanel
                        key={nav.openMenu.id}
                        menu={nav.openMenu}
                        onNavigate={(label, href) => {
                          nav.onNavigate(label, href, { isSubLink: true });
                          nav.closeMenus();
                        }}
                      />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </nav>
            <div className="ml-auto flex items-center gap-2">
              {nav.isAuthenticated ? (
                <>
                  <NotificationDropdown viewAllLink={`/${nav.user?.role}/notifications`} />
                  <ProfileButton />
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" asChild className="hidden px-4 text-sm sm:inline-flex">
                    <Link href={NAV_ACTIONS.signIn.href} onClick={() => nav.onAction("sign_in", NAV_ACTIONS.signIn.href)}>
                      {NAV_ACTIONS.signIn.label}
                    </Link>
                  </Button>
                  <Button size="sm" asChild className="px-4 text-sm">
                    <Link href={NAV_ACTIONS.signUp.href} onClick={() => nav.onAction("sign_up", NAV_ACTIONS.signUp.href)}>
                      {NAV_ACTIONS.signUp.label}
                    </Link>
                  </Button>
                </>
              )}
              <button
                type="button"
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-background lg:hidden"
                onClick={nav.toggleMobile}
                aria-label={nav.mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={nav.mobileOpen}
              >
                {nav.mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
      <MobileNav
        open={nav.mobileOpen}
        reduceMotion={nav.reduceMotion}
        isLinkActive={nav.isLinkActive}
        showSignIn={!nav.isAuthenticated}
        onNavigate={(label, href) => {
          nav.onNavigate(label, href, { isMobile: true });
          nav.closeMobile();
        }}
      />
    </header>
  );
};

export default SiteNavbar;
