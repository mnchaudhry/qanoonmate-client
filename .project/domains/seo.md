# SEO

Public marketing pages follow `.project/guides/public-page-seo.md`.

The canonical host is `https://qanoonmate.com` unless `NEXT_PUBLIC_BASE_URL` is set. `app/robots.ts` and `app/sitemap.ts` already read that host.

Signed-in and private paths stay out of the sitemap. `robots.ts` disallows `/admin/*`, `/client/*`, `/lawyer/*`, `/auth/*`, and `/api/*`.

Do not publish a public page that fails a Must rule in the guide. Do not mark a rule as passing unless you checked it.
