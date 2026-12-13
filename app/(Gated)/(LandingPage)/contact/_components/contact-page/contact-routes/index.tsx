import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import SiteSection from '../../../../_components/site-kit/site-section';
import { CONTACT_ROUTES, CONTACT_ROUTES_COPY } from '../contact-page.copy';

const ContactRoutes = () => (
  <SiteSection className="pt-0 md:pt-0">
    <div className="flex flex-col gap-10">
      <h2 className="text-balance text-4xl font-medium leading-tight tracking-tighter text-foreground md:text-5xl">{CONTACT_ROUTES_COPY.title}</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {CONTACT_ROUTES.map((route) => (
          <li key={route.title}>
            <Link href={route.link.href} className="group flex h-full flex-col gap-3 rounded-3xl border border-border p-8 transition-colors hover:bg-secondary">
              <h3 className="text-xl font-medium tracking-tight text-foreground">{route.title}</h3>
              <p className="flex-1 text-base leading-relaxed text-muted-foreground">{route.body}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                {route.link.label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </SiteSection>
);

export default ContactRoutes;
