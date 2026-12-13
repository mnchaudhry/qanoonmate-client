# Public site structure

QanoonMate's public pages, built one by one from this file. Keywords are Ahrefs, Pakistan, 12-month average volume, pulled 12 to 13 December 2026. KD is keyword difficulty, TP is traffic potential; a blank means Ahrefs returned none. The blog plan is in `blog-cluster-plan.md`.

Promise: ask a question about Pakistani law and get an answer that names the statute or the judgment. The law itself is free to read. Credits pay for the AI steps (answers, summaries, drafts).

## Tree

```
/

/features
/features/legal-ai-chat
/features/document-summarizer
/features/legal-drafting
/features/case-law-search

/acts                                        every Act in the library, A to Z
/acts/[act]                                  one page per Act, built from the data
/acts/[act]/[section]                        one page per section, built from the data
  Acts with their own keyword, written first:
/acts/pakistan-penal-code                    ppc 5,800 KD 13
/acts/pakistan-penal-code/section-489-f
/acts/pakistan-penal-code/section-420
/acts/pakistan-penal-code/section-295-c
/acts/pakistan-penal-code/section-506
/acts/pakistan-penal-code/section-354
/acts/pakistan-penal-code/section-509
/acts/pakistan-penal-code/section-380
/acts/code-of-criminal-procedure             crpc 800 KD 3
/acts/code-of-criminal-procedure/section-144
/acts/code-of-criminal-procedure/section-154
/acts/code-of-criminal-procedure/section-22a
/acts/code-of-criminal-procedure/section-497
/acts/code-of-civil-procedure                cpc 1,400 KD 0
/acts/constitution-of-pakistan               2,000 KD 18
/acts/income-tax-ordinance-2001              1,800 KD 17
/acts/companies-act-2017                     1,300 KD 0
/acts/contract-act-1872                      200 KD 0
/acts/peca-2016                              peca 400 KD 9

/guides
/guides/nikah-nama                           5,400 KD 0
/guides/e-stamp-paper                        3,700 KD 8
/guides/bail                                 1,700 KD 3
/guides/succession-certificate               1,500 KD 0
/guides/minimum-wage                         1,400 KD 1
/guides/ntn-registration                     900 KD 3
/guides/company-registration                 800 KD 7
/guides/labour-laws                          250 KD 1
/guides/divorce-and-khula                    khula 150 KD 0
/guides/property-transfer                    mutation 150 KD 0
/guides/inheritance                          100 KD 1

/templates
/templates/resignation-letter                12,000 KD 9
/templates/experience-letter                 5,000 KD 0
/templates/talaq-nama                        900 KD 0
/templates/authority-letter                  800 KD 0
/templates/affidavit                         600 KD 0
/templates/partnership-deed                  600 KD 0
/templates/rent-agreement                    400 KD 0
/templates/sale-deed                         350 KD 0
/templates/appointment-letter                250 KD 0
/templates/power-of-attorney                 200 KD 0
/templates/gift-deed                         150 KD 0
/templates/legal-notice                      80 KD 0

/tools
/tools/salary-tax-calculator                 19,000 KD 1
/tools/inheritance-calculator                2,000 KD 3
/tools/gratuity-calculator                   700 KD 3
/tools/zakat-calculator                      OPTIONAL 8,900 KD 5 (religious finance, your call)

/case-laws
/case-laws/[slug]

/legal-dictionary
/legal-dictionary/[term]

/use-cases
/use-cases/lawyers
/use-cases/law-students
/use-cases/businesses
/use-cases/individuals

/compare
/compare/digilawyer
/compare/pakistan-law-site
/compare/pakistan-law-bot
/compare/qanoonai
/compare/chatgpt

/blogs
/blogs/[slug]                                62 posts in 14 clusters, see blog-cluster-plan.md
/blogs/author/[slug]

/lawyers
/lawyers/[username]
/lawyers/[username]/book                     kept, not the headline

/pricing
/about
/contact
/privacy-policy
/terms-of-services
```

## Not public

App screens: `/chatbot` and `/summarizers`. Their public pages are `/features/legal-ai-chat` and `/features/document-summarizer`.

Removed: `/knowledgebase/faqs` (questions move into each page's FAQ), `/knowledgebase/forums`, `/coming-soon-example`, `/blogs/write`.

## Redirects

Live: `/home` → `/`.

Add when each hub ships:

- `/knowledgebase` → `/acts`
- `/knowledgebase/acts` → `/acts`
- `/knowledgebase/guides` → `/guides`
- `/knowledgebase/drafts` → `/templates`
- `/knowledgebase/case-laws` → `/case-laws`
- `/knowledgebase/dictionary` → `/legal-dictionary`
- `/knowledgebase/faqs`, `/faq` → `/`
- `/knowledgebase/forums` → `/`
- `/contacts` → `/contact`
- `/support` → `/contact`
- `/info/privacy-policy` → `/privacy-policy`
- `/info/terms-of-services` → `/terms-of-services`

## Page templates

Home, feature, Act, section, guide, template, tool, case law, legal dictionary term, use case, compare, blog post, pricing, lawyer, about, contact and legal pages.

## Pages with a keyword

One main keyword per page; no two pages share one. Titles and descriptions are written when each page is designed, following `.project/guides/public-page-seo.md` (title 30 to 60 characters, description 70 to 160).

| URL                                            | Main keyword                          | Volume | KD  | TP     | Secondary keywords                                                                                                                                          | Notes                                                                                    |
| ---------------------------------------------- | ------------------------------------- | ------ | --- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/tools/salary-tax-calculator`                 | tax calculator                        | 19,000 | 1   | 38,000 | tax calculator 2026-27 (12,000), income tax calculator (11,000), tax calculator pakistan (5,900), salary tax calculator (5,500), fbr tax calculator (1,600) | Biggest single opportunity. Top results are DR 0 to 39. Must update every budget (June). |
| `/templates/resignation-letter`                | resignation letter                    | 12,000 | 9   | 2,300  | resignation letter format (3,700)                                                                                                                           | Template page. Global intent; mention the notice period.                                 |
| `/acts/pakistan-penal-code`                    | ppc                                   | 5,800  | 13  | 2,100  | pakistan penal code (700), ppc 1860 (300), ppc full form (250)                                                                                              |                                                                                          |
| `/guides/nikah-nama`                           | nikah nama                            | 5,400  | 0   | 2,400  | nikah nama form (4,400), nikah nama pdf (1,400), nikah nama form pdf (800)                                                                                  |                                                                                          |
| `/templates/experience-letter`                 | experience letter                     | 5,000  | 0   | 500    | experience letter format (3,100)                                                                                                                            | Template page.                                                                           |
| `/guides/e-stamp-paper`                        | e stamp paper                         | 3,700  | 8   | 5,500  | stamp paper (3,500), e stamping (4,400), stamp paper pakistan (600)                                                                                         | 'e stamp' (26,000) and 'e stamp punjab' (6,600) are portal queries; do not target them.  |
| `/tools/inheritance-calculator`                | inheritance calculator                | 2,000  | 3   | 2,000  | islamic inheritance calculator (1,600)                                                                                                                      | Tool page. Top results are DR 13 to 34.                                                  |
| `/acts/constitution-of-pakistan`               | constitution of pakistan              | 2,000  | 18  | 1,500  | constitution of pakistan 1973 (1,200)                                                                                                                       |                                                                                          |
| `/acts/code-of-criminal-procedure/section-144` | section 144                           | 1,900  | 1   | 60     | dafa 144 (400), section 144 meaning (150)                                                                                                                   | Section page.                                                                            |
| `/acts/income-tax-ordinance-2001`              | income tax ordinance 2001             | 1,800  | 17  | 2,600  |                                                                                                                                                             | Act page.                                                                                |
| `/guides/bail`                                 | bail                                  | 1,700  | 3   | 40     | bail in pakistan                                                                                                                                            | Guide page.                                                                              |
| `/guides/succession-certificate`               | succession certificate                | 1,500  | 0   | 800    | succession certificate nadra (1,200), heirship certificate (400), letter of administration (100)                                                            | SERP: NADRA, MOFA, law-firm blogs at DR 0.                                               |
| `/guides/minimum-wage`                         | minimum wage in pakistan              | 1,400  | 1   | 700    | minimum wage pakistan (100)                                                                                                                                 | Guide page. Update each budget.                                                          |
| `/acts/code-of-civil-procedure`                | cpc                                   | 1,400  | 0   | 150    |                                                                                                                                                             | Act page. Check 'cpc' SERP: may mix other meanings.                                      |
| `/acts/companies-act-2017`                     | companies act 2017                    | 1,300  | 0   | 350    | corporate law in pakistan (70)                                                                                                                              | Act page.                                                                                |
| `/templates/talaq-nama`                        | talaq nama                            | 900    | 0   | 150    |                                                                                                                                                             | Template page, not a blog post.                                                          |
| `/guides/ntn-registration`                     | ntn registration                      | 900    | 3   | 6,600  |                                                                                                                                                             | Guide page. 'ntn number' (5,000) is KD 29; secondary only.                               |
| `/acts/code-of-criminal-procedure`             | crpc                                  | 800    | 3   | 350    | crpc pakistan                                                                                                                                               |                                                                                          |
| `/guides/company-registration`                 | how to register a company in pakistan | 800    | 7   | 2,000  | company registration in pakistan (500), secp company registration (350)                                                                                     |                                                                                          |
| `/templates/authority-letter`                  | authority letter format               | 800    | 0   | 400    |                                                                                                                                                             | Template page.                                                                           |
| `/tools/gratuity-calculator`                   | gratuity calculator                   | 700    | 3   | 40     |                                                                                                                                                             | Tool page.                                                                               |
| `/templates/affidavit`                         | affidavit form                        | 600    | 0   | 40     | affidavit format (250)                                                                                                                                      | Template page.                                                                           |
| `/acts/pakistan-penal-code/section-489-f`      | 489 f ppc                             | 600    | 0   | 150    | 489f punishment (150), 489-f ppc (60)                                                                                                                       | Section page.                                                                            |
| `/templates/partnership-deed`                  | partnership deed                      | 600    | 0   | 10     | partnership deed format (150), partnership deed pakistan (20)                                                                                               | Template page.                                                                           |
| `/acts/pakistan-penal-code/section-295-c`      | 295 c                                 | 450    | 0   | 100    | 295c law in pakistan (80)                                                                                                                                   | Section page. Sensitive; statute text and neutral summary only.                          |
| `/templates/rent-agreement`                    | rent agreement                        | 400    | 0   | 200    | rent agreement format (350)                                                                                                                                 | Template page.                                                                           |
| `/acts/pakistan-penal-code/section-420`        | 420 ppc                               | 400    | 0   |        | section 420 (100), 420 case in pakistan (150)                                                                                                               | Section page.                                                                            |
| `/acts/peca-2016`                              | peca                                  | 400    | 9   | 70     | prevention of electronic crimes act 2016 (60), peca 2016 (100), cyber laws in pakistan (90), cyber crime law in pakistan (70)                               | Act page. Complaint-portal queries (FIA, NCCIA) are left out.                            |
| `/templates/sale-deed`                         | sale deed                             | 350    | 0   | 70     | sale deed format (80)                                                                                                                                       | Template page.                                                                           |
| `/guides/labour-laws`                          | labor laws in pakistan                | 250    | 1   | 400    | labour laws in pakistan (250), labour laws in pakistan for private companies (150), employment laws in pakistan (60)                                        |                                                                                          |
| `/templates/appointment-letter`                | appointment letter format             | 250    | 0   | 450    |                                                                                                                                                             | Template page.                                                                           |
| `/templates/power-of-attorney`                 | general power of attorney             | 200    | 0   | 150    | power of attorney for property (150), power of attorney format (50)                                                                                         | Template page.                                                                           |
| `/acts/pakistan-penal-code/section-506`        | 506 ppc                               | 200    | 0   | 10     |                                                                                                                                                             | Section page.                                                                            |
| `/acts/pakistan-penal-code/section-354`        | 354 ppc                               | 200    | 0   | 40     |                                                                                                                                                             | Section page.                                                                            |
| `/acts/pakistan-penal-code/section-509`        | 509 ppc                               | 200    | 0   | 50     |                                                                                                                                                             | Section page.                                                                            |
| `/guides/divorce-and-khula`                    | khula procedure in pakistan           | 150    | 0   | 90     | divorce procedure in pakistan (80), khula (350), divorce law in pakistan (70)                                                                               |                                                                                          |
| `/guides/property-transfer`                    | what is mutation in property          | 150    | 0   | 200    | inteqal (300), mutation of property (150), property transfer (30)                                                                                           |                                                                                          |
| `/templates/gift-deed`                         | gift deed                             | 150    | 0   | 60     | gift deed format (70), hiba nama (20)                                                                                                                       | Template page.                                                                           |
| `/acts/pakistan-penal-code/section-380`        | 380 ppc                               | 150    | 0   | 20     |                                                                                                                                                             | Section page.                                                                            |
| `/acts/code-of-criminal-procedure/section-22a` | 22a crpc                              | 150    | 0   | 150    | 22a 22b crpc (60)                                                                                                                                           | Section page.                                                                            |
| `/acts/code-of-criminal-procedure/section-154` | 154 crpc                              | 150    | 0   | 30     | section 154 crpc pakistan (90)                                                                                                                              | Section page.                                                                            |
| `/guides/inheritance`                          | inheritance law in pakistan           | 100    | 1   | 40     | succession act 1925 (80)                                                                                                                                    |                                                                                          |
| `/acts/code-of-criminal-procedure/section-497` | 497 crpc                              | 90     | 0   | 0      | post arrest bail (90), section 497 crpc pakistan (30)                                                                                                       | Section page.                                                                            |
| `/templates/legal-notice`                      | legal notice format pakistan          | 80     | 0   | 100    | legal notice (350), legal notice format (200)                                                                                                               | Template page.                                                                           |
| `/features/legal-ai-chat`                      | ai lawyer pakistan                    | 20     |     |        | legal advice (70, KD 18)                                                                                                                                    | Feature page. Almost no search volume; for conversion and internal links.                |
| `/tools/zakat-calculator` (optional)           | zakat calculator                      | 8,900  | 5   | 6,200  | zakat calculator pakistan (1,300), gold zakat calculator (500)                                                                                              | Religious finance, not law. Build only if you want it.                                   |

## Pages without a search keyword

| URL                                                                                                   | Why it exists                                                    |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `/`                                                                                                   | Brand and conversion.                                            |
| `/features`, `/features/document-summarizer`, `/features/legal-drafting`, `/features/case-law-search` | Explain each AI step; guides and templates link to them.         |
| `/case-laws/*`, `/legal-dictionary/*`                                                                 | Library pages built from data; long-tail search.                 |
| `/use-cases/*`                                                                                        | Conversion and internal links. No Pakistan query has volume.     |
| `/compare/*`                                                                                          | Sales pages. Competitor brand queries belong to the competitors. |
| `/pricing`, `/lawyers/*`, `/about`, `/contact`, legal pages                                           | Conversion, trust and required pages.                            |

## Not targeted

- Government-portal queries (fbr, e challan, cnic, eobi, frc, plra, pta tax check, e stamp punjab, fia and nccia complaints): the official sites own them.
- Competitor brand names (digilawyer, pakistan law site): their homepages own them.
- PTA mobile tax, school application letters, US law and US product queries: not Pakistani law.

## Before writing each page

Check the live Google results for its keyword first. Only the tax calculator, inheritance calculator, succession certificate and the first eight pages have been checked.

## What the competitor research showed

- Pakistani legal AI sites (DigiLawyer, Pakistan Law Site, Pakistan Law Bot, QanoonAI, LawGPT) get almost all their search traffic from their own brand names. Nobody owns the legal-help keywords.
- Small sites rank with tools and short procedure guides: a Karachi law firm's top page is its inheritance calculator, and tax calculator sites at Domain Rating 0 to 20 get 20,000 to 35,000 visits a month.
- Thin blog posts on statute topics barely rank. An Act or section page plus a guide does better.
