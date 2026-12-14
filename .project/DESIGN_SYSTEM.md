# Design system

The look every public page follows. The site is being redesigned page by page, starting with the home page. When a page and this file disagree, this file wins; when the owner gives a new rule, update this file in the same change.

Short version: `preferences/clear-design.md`.

## Principles

1. **Clear.** White page, one column of content, plenty of space. Nothing decorative that does not explain the product.
2. **Plain.** Say what the page is and what the visitor can do. No slogans, no invented numbers.
3. **Consistent.** One radius, one button height, one spacing scale, one way to hover. A new page reuses what exists before adding anything.
4. **Restrained colour.** Brand green marks the main action and one highlight per region. Everything else is neutral.

## Colour tokens

Defined in `app/globals.css` (light in `:root`, dark in `.dark`). Use the Tailwind class for the token (`bg-primary`, `text-muted-foreground`, `border-border`). No raw hex or rgb in components, no default Tailwind palette colours (`bg-blue-500`), no second `:root` block. The public site overrides the neutrals in `.site` with Brinn's warm greys: text `rgb(10 10 10)`, secondary text the same ink at 65%, surface `rgb(239 240 231)`, borders `rgb(236 235 230)`.

| Token | Light value | Use |
| --- | --- | --- |
| `--background` | `hsl(0 0% 100%)` | Page background. Always pure white on public pages |
| `--foreground` | `hsl(222.2 84% 4.9%)` | Headings and body text |
| `--muted-foreground` | `hsl(215.4 16.3% 46.9%)` | Secondary text, descriptions, meta |
| `--primary` | `rgb(25, 163, 81)` | Brand green. Primary buttons, links, one highlight per region |
| `--primary-foreground` | `hsl(210 40% 98%)` | Text on a green fill |
| `--primary-dark` | `hsl(127 16% 13%)` | Dark green ink, used sparingly |
| `--secondary` | `hsl(210 40% 96%)` | Quiet fill. Hover state for outline and ghost buttons, menu rows |
| `--muted` | `hsl(215 20% 90%)` | Hover state for secondary buttons, dividers on fills |
| `--surface` | `hsl(150 15% 94%)` | Raised band or panel (footer, a section that needs separating) |
| `--card` | `hsl(0 0% 100%)` | Card fill |
| `--border` | `hsl(220 10% 85%)` | Every hairline: cards, inputs, outline buttons, dividers |
| `--ring` | `rgb(25, 163, 81)` | Focus ring, shown at 40% opacity |
| `--accent` | `hsl(150 15% 80%)` | Soft green tint. Not a hover colour |
| `--destructive` | `hsl(0 84.2% 60.2%)` | Destructive actions only |

Status colours (success, warning, error) are for status only, never decoration.

## Radius

`--radius` is `0.75rem`: slightly rounded, never sharp. Buttons are the exception: they are pills by default.

| Class | Size | Use |
| --- | --- | --- |
| `rounded-md` | 10px | Inputs, menu rows, small chips, `rect` buttons |
| `rounded-lg` | 12px | Cards, dropdown panels |
| `rounded-xl` | 16px | Large panels, section images, previews |
| `rounded-full` | | Buttons (the default `pill` shape), avatars, status dots |

One radius per kind of surface. Do not mix square and rounded corners on the same kind of element.

## Buttons

Use `components/ui/button.tsx`. Do not restyle height, radius or padding at the call site; add a variant or size there instead.

**Shape.** `shape="pill"` (fully rounded) is the default for every button. Use `shape="rect"` (10px corners) only where a square-cornered button is explicitly wanted, such as inside a dense toolbar.

**Sizes.** Every standard button is the same height as the navbar's "Get started".

| Size | Height | Padding | Use |
| --- | --- | --- | --- |
| `default` | 44px (`h-11`) | `px-6` | The standard button everywhere: navbar, forms, cards |
| `lg` | 44px (`h-11`) | `px-8` | Hero and closing calls to action. Same height, wider |
| `sm` | 36px (`h-9`) | `px-3`, `text-xs` | Dense app UI, tables, inline actions |
| `icon` | 36px square | | Icon-only buttons, with an `aria-label` |

**Variants.**

| Variant | Look | Hover |
| --- | --- | --- |
| `default` | Green fill, light text | Fill lightens (`primary/90`) |
| `outline` | White fill, `--border` hairline, dark text | Fill becomes `--secondary`. Text colour does not change |
| `secondary` | `--secondary` fill, dark text | Fill becomes `--muted` |
| `ghost` | No fill | Fill becomes `--secondary` |
| `link` | Green text | Underline |
| `destructive` | Red fill | Fill lightens |

Buttons are flat: no shadows, no gradients, no scale-on-hover. A pair of actions is one `default` and one `outline`. Labels are the action ("Ask a legal question", "Get started"), not a slogan. An icon after the label is an arrow only when the button goes somewhere.

## Hover and focus

- Hover lightens or tints the fill. It never recolours the text and never adds a shadow.
- Text links underline on hover.
- Focus shows a 2px green ring at 40% opacity (`focus-visible:ring-2 focus-visible:ring-ring/40`).

## Surfaces

- Separate regions with whitespace, a 1px `--border`, or a switch to `--surface`. Not with shadows.
- Cards: `--card` fill, `--border` hairline, `rounded-lg`, no shadow. Hover on a clickable card tints the fill or the border, nothing else.
- Dropdown panels: white, `--border`, `rounded-lg`, one light shadow is allowed so they lift off the page.
- No decorative gradients, meshes, glows or tinted page washes on new sections.

## Type

The public site (everything under the `.site` wrapper in the landing layout) uses the Brinn design system with QanoonMate's green as the only brand colour. Fonts are loaded in `app/layout.tsx`: Nunito for body text and Figtree for headings, applied by the `.site` rules in `globals.css`. Dashboards keep Inter and Poppins. Do not add another family.

| Role | Classes | Rules |
| --- | --- | --- |
| Page title (H1) | `text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight` | One per page. The home hero may go larger |
| Section title (H2) | `text-4xl md:text-5xl font-medium leading-tight tracking-tighter` | Clearly smaller than the H1 |
| Card title (H3) | `text-lg font-semibold` | |
| Lead | `text-base sm:text-lg text-muted-foreground` | One sentence under the H1. Not under every section |
| Body | `text-base leading-relaxed` | |
| Small / meta | `text-sm text-muted-foreground` | Dates, captions, helper text |
| Eyebrow | `text-xs font-medium uppercase tracking-wide text-muted-foreground` | Column headings in menus and the footer only |

Tighten tracking only on large headings. Body text stays at normal tracking and normal weight. Do not use `font-light` for body copy.

## Spacing and layout

Tailwind's scale only; no one-off pixel values.

| Step | Use |
| --- | --- |
| 4, 8 | Inside controls and tight stacks |
| 12, 16 | Related text, form fields |
| 24, 32 | Between blocks inside a section |
| 96, 128 | Between sections (`py-24 md:py-32`) |

- Content sits in one centred column: `max-w-6xl` with `px-6 md:px-10`. Reading text is capped at `max-w-2xl` or `max-w-3xl`.
- Article headings keep modest space above them: about 32px above an H2 and 16px above an H3.
- The navbar is fixed; the first section on a page leaves room for it.

## Navigation

- Navbar: a fixed white bar with a hairline. Logo, then Features, Law library, and Resources. Those three open one panel under the menu, sized to the links, on hover or click. The panel closes when the pointer leaves or Escape is pressed. Blog, Lawyers, and Pricing are links. Sign in is `outline` and Get started is `default`. Below `lg`, a menu button opens a white sheet with the same sections.
- Footer: `--surface` band with a hairline top border, logo and one line, contact links, then link columns for every hub.
- Links come from `app/(Gated)/(LandingPage)/_components/site-links/`. Add a page there, not in the component.

## Motion

- Short and quiet: fade or rise in on load or on scroll, 0.3 to 0.7 seconds, ease-out.
- Nothing loops forever except an intentional indicator. Respect `prefers-reduced-motion` in new work.
- No scale-on-hover, no bouncing, no parallax for its own sake.

## Icons

- `lucide-react`, 16px in buttons and rows, 20px beside headings.
- Icons are neutral (`text-muted-foreground` or the text colour). Green only when the icon is the one highlight of its region.

## Images

- The image shows what the section is about. A real product screen or a real photograph, never a generic stand-in or a person-at-a-laptop by default.
- Vary the subject: a document, a place, a screen, an object, a person when the section is about a person.
- Vary the palette and setting too. Warm wood, orange and brown tones are not the default; use white, stone, grey, cool daylight and other settings so one warm tone does not dominate the page.
- Brand colour in a picture is a small natural touch of the existing green, not a recoloured scene or an overlay.
- Steps in a how-it-works section may use simple illustrations; everything else defaults to photography or product screens.
- `next/image`, sized for its slot, `.webp` or `.jpg` for photos, `.svg` for marks. Content images have alt text that states the content; decorative images use `alt=""`. The hero image uses `priority`.
- Generate one sample and get the owner's approval before generating a set. Generations go to the team account's private folder.

### Where images live

- Site images live on Cloudflare R2 (bucket `qanoonmate`), not in `public/`. `public/` keeps only files that must be served from the site's own domain, such as `pdf.worker.js`.
- Production reads `site/...`; development reads `local/site/...`, the same structure. `NEXT_PUBLIC_ASSETS_URL` is the bucket's public URL and `NEXT_PUBLIC_ASSETS_FOLDER=local` is set only in development.
- Folders under `site/`: `home/`, `features/`, `acts/`, `guides/`, `blog/`, `authors/`, `brand/` (logos, share image), `illustrations/`, `placeholders/`. Put a new image in the folder for the section it belongs to, in kebab-case.
- In code, always use `assetUrl("home/hero.webp")` from `@/lib/assets`. Never hard-code an R2 URL or a `/public` path for a site image.
- Upload with `node scripts/r2-upload.mjs <file> <key> both`, which writes to both `site/` and `local/site/`. It reads the R2 keys from `.env`.

## Copy

- The headline names the page in plain language.
- The lead is one sentence about what the visitor can do or get.
- One straight sentence; no mirrored or rhythmic pairs.
- Say the specific thing. Name the person, the document, or the action. A heading that could mean two things is wrong: "The same chat, different questions" does not say who asks or what they ask.
- No em dash in user-facing copy (`preferences/no-em-dash.md`).
- No invented numbers, ratings, user counts or testimonials. Show a figure only when it is real and current.
- Do not link the product name to the home page in body copy.

## Accessibility

- Text contrast meets WCAG AA. `--muted-foreground` is the lightest text colour on white.
- Every interactive element is reachable by keyboard and shows the focus ring.
- Icon-only controls have an `aria-label`; menus set `aria-expanded`.

## Page sections (site kit)

Every public page is built from the shared kit in `app/(Gated)/(LandingPage)/_components/site-kit`. Most pages include all of these, in roughly this order:

| Section | Component | Notes |
|---|---|---|
| Feature page | `feature-page` | The shared feature template: hero, z-fold, how it works, audience carousel, full-width call to action, pricing, FAQ, blog, explore. A new feature page is a content file in `features/_content` plus one line in `feature-pages.ts`. |
| Use case page | `use-case-page` | Its own page: breadcrumb hero with a photo and a citation badge, a numbered task grid, a dark join band, then FAQ on white. A new use case is a content file in `use-cases/_content`. The hub uses the same type, scale and cards. |
| Compare page | `compare-page` | Its own page: centered hero with a QanoonMate card and a competitor card, a side-by-side table, a verdict, then FAQ on white. A new comparison is a content file in `compare/_content`. |
| Guide page | `guide-page` | Its own page: breadcrumb and a large title, a photo with a fact sheet, numbered steps, a four-column card grid, a checklist beside related links, then FAQ on white. A new guide is a content file in `guides/_content`. |
| Tool page | `salary-tax-page` | The salary tax calculator's layout: breadcrumb, a large title, a two-column calculator with a dark results panel, a worked example, then FAQ on white. The inheritance and gratuity calculators use that same layout. |
| Act page | `act-page` | The shared Act template: its own hero (badge with the Act number, a photo with a fact sheet), a grid of key sections, the full chapter index, then z-fold, how it works, use cases, call to action, pricing, FAQ (with Legislation, FAQPage and BreadcrumbList data), blog and explore. A new Act is a content file in `acts/_content` plus one line in `act-pages.ts`. |
| Hero | `site-hero` | Split hero with breadcrumb, a short note under the lead, and a sample question with its reply. The home page keeps its own hero; never copy it onto another page. |
| Z-fold | `site-z-fold` | Alternating image and text rows, numbered, with inline links. Carries the page's secondary keywords. |
| How it works | `site-how-it-works` | Three numbered steps, each with an illustration. |
| Call to action | `site-cta` | Full-width band with a background photo, above pricing. `cta-band` remains the card version. Not at the very end: the newsletter block already sits above the footer. |
| Use cases | `site-use-cases` | Audience cards with photos, linking to `/use-cases/*`. As a carousel, the card shows the title, and the description fades in on hover. |
| Pricing | `site-pricing` | The three credit packages. |
| FAQ | `site-faq` | Heading and numbered rows, `FAQPage` structured data. |
| Blog | `site-blogs` | One featured post and four smaller ones, plus popular guides. |
| Explore more | `site-explore-more` | Internal links with thumbnails. Always the last section before the newsletter and footer. |

- A page type may own a different version of a section (the home page has its own hero, answer demo, law library, summaries and lawyers sections). Add it to the kit when a second page needs it.
- Keep the page on `background` (white). Do not stripe sections between `background` and `surface`. Use `surface` only when one band needs to sit apart, and keep `dark` for the mid-page call to action card. The newsletter is `surface` and the footer is `background`, so the last kit section stays `background`.
- Almost every section carries an image that shows what the section says. Photos by default; illustrations for how-it-works steps. Every image has a small touch of brand green.
- Each page has one primary keyword (H1, title, first lead) and 4 to 6 secondary keywords used in z-fold titles, FAQ and body copy.
