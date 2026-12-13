"use client";

import Link from "next/link";
import Logo from "@/components/logo";
import { FOOTER_COLUMNS, FOOTER_CONTACT, FOOTER_DESCRIPTION } from "../site-links/site-links.copy";
import { CONTACT_ICONS, FOOTER_SOCIALS } from "./site-footer.constants";
import { useSiteFooter } from "./use-site-footer";

const SiteFooter = () => {
  const { year, onLinkClick } = useSiteFooter();

  return (
    <footer className="mt-16 w-full border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo size="md" containerClassName="-ml-3" />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{FOOTER_DESCRIPTION}</p>
            <ul className="mt-5 flex gap-2">
              {FOOTER_SOCIALS.map(({ id, label, href, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:bg-secondary"
                    onClick={() => onLinkClick("social", label, href)}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ul className="space-y-3 text-sm">
            {FOOTER_CONTACT.map(({ kind, text, href }) => {
              const Icon = CONTACT_ICONS[kind];
              return (
                <li key={kind} className="flex items-center gap-2 text-muted-foreground">
                  <Icon className="h-4 w-4 shrink-0" />
                  {href ? (
                    <a href={href} className="underline-offset-4 hover:underline" onClick={() => onLinkClick("contact", text, href)}>
                      {text}
                    </a>
                  ) : (
                    <address className="not-italic">{text}</address>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer" className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-border pt-12 sm:grid-cols-3 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              {column.href ? (
                <Link href={column.href} className="text-sm font-semibold underline-offset-4 hover:underline" onClick={() => onLinkClick(column.title, column.title, column.href ?? "/")}>
                  {column.title}
                </Link>
              ) : (
                <p className="text-sm font-semibold">{column.title}</p>
              )}
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground underline-offset-4 hover:underline" onClick={() => onLinkClick(column.title, link.label, link.href)}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>&copy; {year} QanoonMate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
