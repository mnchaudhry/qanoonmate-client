import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { FOOTER_SOCIALS } from '../../../_components/site-footer/site-footer.constants';
import { CONTACT_CHANNELS, CONTACT_HERO_COPY, CONTACT_SOCIAL_LABEL } from './contact-page.copy';
import ContactForm from './contact-form';
import ContactRoutes from './contact-routes';

const ContactPage = () => {
  const [home, current] = CONTACT_HERO_COPY.breadcrumbs;

  return (
    <>
      <section className="bg-background px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
        <div className="mx-auto flex max-w-6xl flex-col gap-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href={home.href} className="transition-colors hover:text-foreground">{home.label}</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden />
            <span className="text-foreground">{current.label}</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-10 lg:col-span-5">
              <div className="flex flex-col gap-6">
                <h1 className="text-5xl font-medium leading-none tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
                  {CONTACT_HERO_COPY.title[0]} <span className="block text-primary">{CONTACT_HERO_COPY.title[1]}</span>
                </h1>
              </div>
              <dl className="flex flex-col divide-y divide-border border-y border-border">
                {CONTACT_CHANNELS.map((channel) => (
                  <div key={channel.label} className="flex items-center justify-between gap-4 py-5">
                    <dt className="text-sm text-muted-foreground">{channel.label}</dt>
                    <dd>
                      <a href={channel.href} className="text-lg font-medium text-foreground underline-offset-4 hover:underline">{channel.value}</a>
                    </dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4 py-5">
                  <dt className="text-sm text-muted-foreground">{CONTACT_SOCIAL_LABEL}</dt>
                  <dd className="flex flex-wrap justify-end gap-x-4 gap-y-1">
                    {FOOTER_SOCIALS.map((social) => (
                      <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer" className="text-base font-medium text-foreground underline-offset-4 hover:underline">{social.label}</a>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <ContactRoutes />
    </>
  );
};

export default ContactPage;
