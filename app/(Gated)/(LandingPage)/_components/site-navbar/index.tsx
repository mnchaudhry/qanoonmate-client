"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/logo";
import NotificationDropdown from "@/components/notification-dropdown";
import ProfileButton from "@/components/profile-button";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { NAV_ACTIONS, NAV_LINKS, NAV_MENUS } from "../site-links/site-links.copy";
import MobileNav from "./mobile-nav";
import NavMenuPanel from "./nav-menu-panel";
import { useSiteNavbar } from "./use-site-navbar";

const SiteNavbar = () => {
  const { isScrolled, isAuthenticated, user, isBeta, isAdmin, mobileOpen, toggleMobile, closeMobile, isLinkActive, isMenuActive, onNavigate, onAction } = useSiteNavbar();

  return (
    <>
      {isBeta && (
        <div className="hidden bg-indigo-500 p-2 text-center text-white md:block">
          <p className="text-sm">
            You are using the beta version of QanoonMate. Please report any issues to{" "}
            <a href="mailto:support@qanoonmate.com" className="underline">
              support@qanoonmate.com
            </a>
          </p>
        </div>
      )}
      {isAdmin && (
        <div className="hidden bg-lime-700 p-2 text-center text-white md:block">
          <p className="text-sm">Welcome, Supreme Admin! You now possess godlike powers. Please use them only for good (and maybe a little mischief).</p>
        </div>
      )}
      <nav
        className={cn("fixed top-0 z-[60] w-full transition-all duration-300 ease-in-out", {
          "md:pt-16": (isBeta || isAdmin) && !isScrolled,
          "h-[80px] border-b border-border bg-background": isScrolled || mobileOpen,
          "h-[100px] bg-transparent": !isScrolled && !mobileOpen,
        })}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-2 px-4 md:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background lg:hidden"
              onClick={toggleMobile}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Logo size="sm" containerClassName="sm:hidden" />
            <Logo size="md" containerClassName="hidden sm:flex" />
          </div>

          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {NAV_MENUS.map((menu) => (
                <NavigationMenuItem key={menu.id}>
                  <NavigationMenuTrigger className={cn({ "bg-secondary": isMenuActive(menu), "bg-transparent": !isMenuActive(menu) })}>{menu.label}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <NavMenuPanel menu={menu} onNavigate={(label, href) => onNavigate(label, href, { isSubLink: true })} />
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
              {NAV_LINKS.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(navigationMenuTriggerStyle(), { "bg-secondary": isLinkActive(link.href), "bg-transparent": !isLinkActive(link.href) })}
                    onClick={() => onNavigate(link.label, link.href)}
                  >
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <NotificationDropdown viewAllLink={`/${user?.role}/notifications`} />
              <ProfileButton />
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="outline" asChild className="hidden sm:inline-flex">
                <Link href={NAV_ACTIONS.signIn.href} onClick={() => onAction("sign_in", NAV_ACTIONS.signIn.href)}>
                  {NAV_ACTIONS.signIn.label}
                </Link>
              </Button>
              <Button variant="default" asChild>
                <Link href={NAV_ACTIONS.signUp.href} onClick={() => onAction("sign_up", NAV_ACTIONS.signUp.href)}>
                  {NAV_ACTIONS.signUp.label}
                </Link>
              </Button>
            </div>
          )}
        </div>

        {mobileOpen && (
          <MobileNav
            isLinkActive={isLinkActive}
            showSignIn={!isAuthenticated}
            onNavigate={(label, href) => {
              onNavigate(label, href, { isMobile: true });
              closeMobile();
            }}
          />
        )}
      </nav>
    </>
  );
};

export default SiteNavbar;
