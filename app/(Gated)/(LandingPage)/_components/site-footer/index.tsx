"use client";

import Link from "next/link";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import { FOOTER_COLUMNS, FOOTER_STATEMENT, NAV_ACTIONS } from "../site-links/site-links.copy";
import FooterNewsletter from "./footer-newsletter";
import { FOOTER_SOCIALS } from "./site-footer.constants";
import { useSiteFooter } from "./use-site-footer";

const SiteFooter = () => {
  const { year, onLinkClick } = useSiteFooter();

  return (
    <footer className="w-full bg-primary-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-10 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-4">
            <Logo size="md" className="brightness-0 invert" containerClassName="-ml-3" />
            <p className="max-w-xs text-3xl font-medium leading-tight tracking-tight text-white">{FOOTER_STATEMENT}</p>
            <div className="flex items-center gap-2">
              <Button asChild>
                <Link href={NAV_ACTIONS.signUp.href} onClick={() => onLinkClick("cta", NAV_ACTIONS.signUp.label, NAV_ACTIONS.signUp.href)}>
                  {NAV_ACTIONS.signUp.label}
                </Link>
              </Button>
              <Link
                href={NAV_ACTIONS.signIn.href}
                onClick={() => onLinkClick("cta", NAV_ACTIONS.signIn.label, NAV_ACTIONS.signIn.href)}
                className="rounded-full px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-70"
              >
                {NAV_ACTIONS.signIn.label}
              </Link>
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col gap-4">
                {column.href ? (
                  <Link href={column.href} className="text-sm font-semibold text-white transition-opacity hover:opacity-70" onClick={() => onLinkClick(column.title, column.title, column.href ?? "/")}>
                    {column.title}
                  </Link>
                ) : (
                  <p className="text-sm font-semibold text-white">{column.title}</p>
                )}
                <ul className="flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-white/60 transition-colors hover:text-white" onClick={() => onLinkClick(column.title, link.label, link.href)}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <FooterNewsletter />
        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} QanoonMate. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_SOCIALS.map((social) => (
              <li key={social.id}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-white transition-opacity hover:opacity-70" onClick={() => onLinkClick("social", social.label, social.href)}>
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
