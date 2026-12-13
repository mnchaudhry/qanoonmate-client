# Public page SEO guide

Every public QanoonMate page must be in the sitemap and pass every rule below before it goes live.

Rule IDs follow a shared page-SEO checklist so reviews stay comparable. Product-specific routes from other sites are not part of this guide.

|             |                                                                                                           |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| Site        | `https://qanoonmate.com` (`NEXT_PUBLIC_BASE_URL`, else this host in `app/robots.ts` and `app/sitemap.ts`) |
| Applies to  | Every new or changed public page in this client                                                           |
| Enforced by | `.claude/rules/public-page-seo.md`, `.cursor/rules/public-page-seo.mdc`                                   |

## Scope

**Public (in scope):** marketing and content pages that should be indexed. They live under the landing routes and any other route that is allowed in `app/robots.ts` and listed in `app/sitemap.ts`.

**Not public (never in the sitemap):** paths `robots.ts` disallows: `/admin/*`, `/client/*`, `/lawyer/*`, `/auth/*`, `/api/*`. Also search and filter URLs, staging hosts, and preview hosts.

## Severity

| Severity | Meaning                            | Blocks go-live?                   |
| -------- | ---------------------------------- | --------------------------------- |
| Must     | Breaks indexing, ranking, or trust | Yes                               |
| Should   | Hurts quality or performance       | No. Log it and say why it remains |
| Info     | Worth watching                     | No                                |

## How a new page goes live

1. Pick the slug, main keyword, title, meta description, and H1 before building.
2. Run the cannibalization check (L11) before building.
3. Plan internal links: at least one existing page links to the new page, and the new page links to the home page and its hub.
4. Build the page, then check every Must and Should rule.
5. Fix every Must failure. List any Should failure you are leaving and why.
6. Changing, moving, or removing a live URL needs a redirect to the closest relevant page. Add the old path to the retired-paths list (C2).

## Instructions for agents

- Follow every rule in this guide while building.
- Before building, read the sitemap (`app/sitemap.ts` locally, or `https://qanoonmate.com/sitemap.xml` when it is live). If a page already targets the same keyword or intent, update that page, or get approval for a second page (L11).
- Treat a request that conflicts with this guide as a conflict. Follow the guide and name the rule.
- Stop and ask before creating more than 10 pages at once or many pages from one template (L1).
- When done, list each Must and Should rule as **Pass**, **Fail**, or **Not checked**. Say what you could not check.
- Never mark Pass unless you checked it.
- Never say a page is ready to go live.

## 3. Sitemap coverage

| ID  | Rule                        | Passes when                                                                | Severity |
| --- | --------------------------- | -------------------------------------------------------------------------- | -------- |
| A1  | Every public page is listed | A public page found in routes or by following links appears in the sitemap | Must     |
| A2  | Only live pages are listed  | Every sitemap URL returns 200, is indexable, and is self-canonical         | Must     |
| A3  | No duplicates               | Each URL appears once                                                      | Should   |
| A4  | URLs in canonical form      | `https://qanoonmate.com`, lowercase, no trailing slash, no query string    | Must     |
| A5  | Sitemap is valid            | Returns 200, valid XML, under 50,000 URLs and 50 MB                        | Must     |
| A6  | robots.txt agrees           | robots.txt points at the sitemap and does not block a sitemap URL          | Must     |
| A7  | lastmod is sane             | `<lastmod>` is absent or not in the future                                 | Info     |

## 4. Status and links

| ID  | Rule                        | Passes when                                                                                                 | Severity |
| --- | --------------------------- | ----------------------------------------------------------------------------------------------------------- | -------- |
| B1  | Page returns 200            | The URL answers 200 with no redirect                                                                        | Must     |
| B2  | No soft 404                 | A 200 page has an `<h1>` and body text, and does not say it is missing                                      | Must     |
| B3  | Clean redirects             | A redirect is one hop and ends at a 200                                                                     | Must     |
| B4  | Responds in time            | No 5xx. The page loads within 10 seconds                                                                    | Should   |
| B5  | Real 404                    | A random missing URL returns 404                                                                            | Must     |
| B6  | Host and protocol           | `http://` and any non-canonical host redirect to `https://qanoonmate.com` in one hop                        | Must     |
| C1  | No broken links             | No href on the page resolves to a 4xx                                                                       | Must     |
| C2  | No retired routes           | No href uses a path on the retired list below                                                               | Must     |
| C3  | No links through redirects  | Internal links use the final URL                                                                            | Should   |
| C5  | External link attributes    | Paid links use `rel="sponsored"`. User content uses `rel="ugc"`                                             | Should   |
| C6  | Internal links are followed | Links to this host do not use nofollow                                                                      | Should   |
| C7  | No wrong hosts              | No link to staging, preview, or localhost                                                                   | Must     |
| C8  | Assets load                 | Images, scripts, and iframes use https and do not 4xx                                                       | Must     |
| C9  | Crawlable links             | Navigation, cards, and CTAs use real `<a href>` links                                                       | Must     |
| C10 | Contextual home link        | At least one followed `<a href>` to the home URL sits in body text, not in the header, logo, nav, or footer | Must     |

**Retired paths.** None are recorded yet. When a URL is retired, add it here and link the destination instead.

## 5. Indexability and canonical

| ID  | Rule                     | Passes when                                                                                             | Severity |
| --- | ------------------------ | ------------------------------------------------------------------------------------------------------- | -------- |
| D1  | No noindex meta          | robots and googlebot meta contain no noindex, nofollow, or none                                         | Must     |
| D2  | No noindex header        | No `X-Robots-Tag: noindex` on a sitemap page                                                            | Must     |
| D3  | Not blocked              | robots.txt does not disallow the path                                                                   | Must     |
| D4  | Staging hidden           | Staging and preview hosts noindex or require login                                                      | Must     |
| D5  | Private routes           | Disallowed app routes are not in the sitemap. Prefer noindex on them so a crawler can see the directive | Must     |
| E1  | One canonical            | Exactly one `<link rel="canonical">`                                                                    | Must     |
| E2  | Self-canonical           | The canonical equals the page URL: https, same host, same case, no trailing slash, no query             | Must     |
| E3  | Localized pages          | A localized URL canonicals to itself                                                                    | Must     |
| E4  | No conflicting canonical | No `Link` header disagrees with the HTML canonical                                                      | Should   |
| E5  | Parameter URLs           | `?sort=`, `?ref=`, and UTM URLs canonical to the clean URL                                              | Must     |

## 6. Title, description, and Open Graph

Each page has its own title (30 to 60 characters), description (70 to 160 characters), and a working share image.

| ID  | Rule                | Passes when                                                   | Severity |
| --- | ------------------- | ------------------------------------------------------------- | -------- |
| F1  | One title           | Exactly one non-empty `<title>`                               | Must     |
| F2  | Title length        | 30 to 60 characters, including a brand suffix the layout adds | Should   |
| F3  | Unique title        | No other page has the same title                              | Must     |
| F4  | No template leaks   | No undefined, null, `{{`, Untitled, or doubled brand suffix   | Must     |
| F5  | Title is relevant   | Shares key terms with the `<h1>` and the slug                 | Should   |
| G1  | One description     | Exactly one non-empty meta description                        | Must     |
| G2  | Description length  | 70 to 160 characters                                          | Should   |
| G3  | Unique description  | Not shared with another page, and not a copy of the title     | Should   |
| H1  | OG tags present     | og:title, og:description, og:image, og:url, og:type           | Must     |
| H2  | og:image works      | Absolute https URL, status 200, image content type            | Must     |
| H3  | og:image size       | At least 1200 by 630, under 5 MB                              | Should   |
| H4  | og:url matches      | og:url equals the canonical                                   | Must     |
| H5  | OG text matches     | og:title and og:description follow the title and description  | Should   |
| H6  | Twitter card        | `summary_large_image` and a twitter:image that returns 200    | Should   |
| H7  | Page-specific image | The share image is not one default reused by most pages       | Info     |

## 7. Language and hreflang

Pages without a locale prefix are English. I1 applies now. The rest apply when a localized page exists.

| ID  | Rule                | Passes when                                                         | Severity |
| --- | ------------------- | ------------------------------------------------------------------- | -------- |
| I1  | html lang matches   | `<html lang>` matches the URL locale, otherwise `en`                | Must     |
| I2  | Full hreflang set   | One hreflang per locale the page exists in, including itself        | Must     |
| I3  | x-default           | x-default points at the default-language page                       | Should   |
| I4  | Reciprocal          | If page A lists page B, page B lists page A                         | Must     |
| I5  | Targets are healthy | Every hreflang URL returns 200, is indexable, and is self-canonical | Must     |
| I6  | Valid codes         | Valid language codes, used the same way on every page               | Should   |
| I7  | og:locale matches   | og:locale matches the page locale                                   | Should   |
| I8  | Content-Language    | When the header is sent, it matches the page locale                 | Should   |
| I9  | Translated text     | Title and description are in the page language                      | Should   |

## 8. Other defaults

| ID  | Rule                | Passes when                                                                                                                         | Severity |
| --- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| J1  | One h1              | Exactly one non-empty `<h1>`                                                                                                        | Must     |
| J2  | Heading order       | Headings do not skip a level                                                                                                        | Info     |
| J3  | Structured data     | JSON-LD parses. Organization or WebSite on the home page. BreadcrumbList on pages below home. FAQPage only where the FAQ is visible | Should   |
| J4  | Image alt text      | Content images have alt text. Decorative images use `alt=""`                                                                        | Should   |
| J5  | Viewport            | A viewport meta tag is present                                                                                                      | Must     |
| J6  | Security headers    | HSTS, X-Content-Type-Options, and Referrer-Policy are sent                                                                          | Should   |
| J7  | URL hygiene         | Lowercase, hyphens, no double slashes. Case and trailing-slash variants redirect to the canonical URL                               | Should   |
| J8  | No client redirects | No meta refresh and no JavaScript redirect                                                                                          | Should   |
| J10 | No orphans          | Every sitemap page is linked from at least one other page                                                                           | Info     |
| J11 | Video poster        | Every video has a poster. Video pages carry VideoObject schema                                                                      | Should   |
| J13 | Click depth         | Every sitemap page is within 3 clicks of home                                                                                       | Info     |

## 9. Performance and rendering

Check the mobile version.

| ID  | Rule              | Passes when                                                           | Severity |
| --- | ----------------- | --------------------------------------------------------------------- | -------- |
| K1  | Core Web Vitals   | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 on mobile                        | Must     |
| K2  | Content in HTML   | H1, main text, and links are in the server HTML                       | Must     |
| K3  | Images optimized  | Width and height set, below-the-fold images lazy, hero image not lazy | Should   |
| K4  | Mobile parity     | Mobile shows the same content, links, and structured data as desktop  | Must     |
| K5  | AI crawler policy | robots.txt rules for AI crawlers match the agreed policy              | Info     |

## 10. Content quality

| ID  | Rule                | Passes when                                                                                                                         | Severity |
| --- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------- |
| L1  | No bulk publishing  | No more than 10 new pages go live on the same day without written approval. Approved batches still go live at no more than 10 a day | Must     |
| L2  | Original content    | Body text is written for this page. Swapping a keyword into a template is not original                                              | Must     |
| L3  | Real value          | The page answers one need, stated in the H1 or first paragraph, and has at least two elements written only for this page            | Must     |
| L4  | No near-duplicates  | Shares no more than half of its body with any other page, ignoring nav, footer, and shared blocks                                   | Must     |
| L5  | Minimum content     | A landing page has at least 300 words of body text that appear on no other page, ignoring nav, footer, and shared blocks            | Must     |
| L6  | Human review        | A named person has read AI-written text and checked every factual claim. Name them in the pull request                              | Must     |
| L7  | No keyword stuffing | Keywords appear only where they read naturally                                                                                      | Must     |
| L8  | No hidden text      | No text or links hidden with CSS, tiny type, or off-screen placement. FAQs a visitor can open are fine                              | Must     |
| L9  | No doorway pages    | Close keyword variations share one page                                                                                             | Must     |
| L10 | Clear owner         | The page has a named owner who reviews it at least every 6 months                                                                   | Should   |
| L11 | No cannibalization  | Before building, check the sitemap for a page with the same main keyword or intent. Update it, or get approval first                | Must     |

## Notes

- Shared chrome is fine. The body copy of each page is written for that page (L2, L4).
- Keep title, description, canonical, and Open Graph together in that page's metadata.
- Claims about the product are facts under L6. Check them against what the client actually does.
