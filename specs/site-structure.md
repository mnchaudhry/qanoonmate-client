# Public site structure

Researched 13 December 2026 (Asia/Karachi). No pages were built. Blog clusters are not in this file. They wait until this structure is approved.

Search numbers are from Ahrefs. Volume is the 12-month average (`volume`). "Latest month" is `volume_monthly`. KD is keyword difficulty. TP is traffic potential. A blank KD or TP means Ahrefs did not return one. Site Explorer figures use 12 December 2026. Keyword and SERP dates are the `serp_last_update` on each row. Country is Pakistan unless a row says US. Ahrefs `org_cost` is US cents, shown here in dollars.

QanoonMate had 0 organic keywords and 0 organic traffic in Pakistan on 12 December 2026. Nothing already ranks, so existing URLs are kept for continuity, not because Google is sending them visits.

## Promise

Ask a question about Pakistani law and get an answer that names the statute or the judgment. Pay with credits for the AI steps.

The smallest set that delivers that:

1. Ask in plain language and get an answer that cites the statute or the judgment.
2. Open the Act or the judgment the answer used.
3. Summarize a document you upload.
4. Start a common draft from the facts you give.
5. Credits pay for those AI steps. Reading the public texts can stay open.
6. The lawyer list stays on the site. It is not the front door and it is not the headline.

Audience is a lay person or a lawyer. The same pages serve both. A lawyer page and a lay page for the same question would split one intent.

## Competitors

Direct, Pakistan first.

| Site | What they offer | Who it is for | Price, as published | Search, Pakistan, 12 Dec 2026 | What the numbers show |
| --- | --- | --- | --- | --- | --- |
| DigiLawyer, digilawyer.org | Cited research, judgment search, drafting, chat with a judgment. Credits. | Advocates. The public line is "Find the citation you need. In 30 seconds." | Free is PKR 0, with 200 one-time credits for search and one matter. AI features are not on the free plan. Paid credit prices were not on the part of the pricing page that loaded. | 9 keywords, 594 visits, value $109.96 | Almost all of that is the brand: "digilawyer" and "digi lawyer". Statute URLs had about 0 visits. |
| Pakistan Law Site, pakistanlawsite.com | Reporter database since 2002 (PLD, SCMR, and the other named journals). | Anyone who pays for the library. | Their site: quarterly Rs 9,000, registration Rs 2,000, annual Rs 36,000, international annual $700. | 57 keywords, 2,485 visits, value $339.27 | The only page with traffic is the homepage. Top keyword is their own name (volume 1,800, KD 5, TP 2,500). |
| Pakistan Law Bot, pakistanlawbot.com | Cited research, drafts, document review, and a lawyer marketplace. English and Urdu. | Lay people and lawyers. | Not collected. | 62 keywords, 89 visits, value $3.67 | The visits are explainers: nikah nama, section 420, 489-F, PPC full form. The homepage's top keyword was "easy law.ai" at volume 10. |
| QanoonAI, qanoonai.pk | Cited research and a large tool list. | Judges, lawyers, and citizens. | Free, Research PKR 120,000 per year, Chambers PKR 25,000 per month. Not credits. | 7 keywords, 4 visits | A subscription product with almost no search traffic. |
| LawGPT, lawgpt.pk | Chat, judgments, statutes, drafting, case management. | Pakistan. | Their pricing page said the listed plans are future pricing and the beta is temporary. Current beta terms were not taken as a price. | 0 keywords, 0 visits | No measurable organic search. |
| QanoonX, qanoonx.com | Chat, judgments, drafting, citations. | Pakistan. | Not collected. | 1 keyword, 0 visits | No measurable traffic. |
| FAI Legal, failegal.site | Pakistan-only research with statute text and citations. | Pakistan. | Their compare page (their own figures, dated 2 Oct 2026): Student Rs 9,900/year to Professional Rs 29,850/year. | 0 keywords, 0 visits | No measurable organic search. |

International, for product ideas only. These are too big to copy as a site, and their keywords are not Pakistan law.

| Site | Search | What to take |
| --- | --- | --- |
| Harvey, harvey.ai | US, 12 Dec 2026: 1,018 organic keywords, 33,237 organic visits, value $186,887. Paid traffic 27,257. | Enterprise legal AI. Their visible search is mostly the brand, careers, and login. Not a model for a Pakistan public site. |
| Legora, legora.com | US, 12 Dec 2026: 119 organic keywords, 2,022 organic visits, value $9,442. Paid traffic 10,173. | Same class of product. Heavy paid search. Top pages were not pulled. |

Open source is not a Pakistan competitor. CourtListener is a US court archive. Indian Kanoon, courtsandcases.com, and the AWS Indian-judgment corpus cover Indian law. They show that a readable public statute or judgment page can exist. They are not a source of Pakistan keywords.

## Keywords that were dropped

| Keyword | Volume | Why it is not a page |
| --- | --- | --- |
| cyber crime pakistan | 1,300, KD 9, TP 9,200 | SERP on 11 Dec 2026 is NCCIA, FIA, and news. Parent topic is "nccia". |
| how to report cyber crime in pakistan | 50, KD 25, TP 3,900 | SERP on 9 Dec 2026 is complaint portals: NCCIA, FIA, PKCERT. The traffic potential belongs to those sites. |
| pakistan law | 150, KD 23, TP 2,100 | Parent topic is "pakistan law site". That is the incumbent's name. |
| pakistan law site, digilawyer | 1,800 and 2,400 | Branded navigational queries. Their homepages already rank. A comparison URL is below, with no keyword assigned. |
| how to file a lawsuit, small claims court, tenant rights, ai lawyer, ai contract review | US volumes from 2,700 to 20,000 | US procedure or US product queries. Wrong jurisdiction for this site. |
| legal advice pakistan, pakistan case law, how to file fir, rent law, cheque bounce, writ petition format | Volume 0, or KD not returned | No search reason to open a page. |

## Tree

Existing URLs stay. New URLs are the ones with a search reason, plus two product pages that the footer already implies. No `/best`, no `/for`, no `/features` (the feature URLs already exist), no app download, no separate use-case hub.

```
/                                          home, product
/chatbot                                   ask a question
/knowledgebase                             library home
  /knowledgebase/acts                      act index
    /knowledgebase/acts/pakistan-penal-code
    /knowledgebase/acts/contract-act-1872
  /knowledgebase/case-laws
  /knowledgebase/dictionary
  /knowledgebase/drafts
    /knowledgebase/drafts/legal-notice
  /knowledgebase/faqs
  /knowledgebase/guides
    /knowledgebase/guides/nikah-nama
    /knowledgebase/guides/divorce
    /knowledgebase/guides/inheritance
    /knowledgebase/guides/section-420
    /knowledgebase/guides/minimum-wage
  /knowledgebase/forums                    exists, not in the sitemap
/blogs                                     articles wait for the cluster plan
/summarizers
/pricing                                   credits
/lawyers                                   available, not the headline
  /lawyers/[username]
  /lawyers/[username]/book
/contact
/about                                     new, footer already links /about
/compare                                   new, no search keyword
  /compare/digilawyer
  /compare/pakistan-law-site
/privacy-policy
/terms-of-services
```

Redirects already live: `/home` → `/`.

Redirects to add later, not built here:

- `/contacts` → `/contact` (footer uses the plural; the page is `/contact`)
- `/faq` → `/knowledgebase/faqs`
- `/support` → `/contact`
- `/info/privacy-policy` → `/privacy-policy`
- `/info/terms-of-services` → `/terms-of-services`

`/chat` is the signed-in chat. It stays. The public page is `/chatbot`.

New templates, if this is approved: an act page, a guide page, a draft page, a compare page, and an about page. That is 5. The existing home, chatbot, knowledge-base index, summarizer, pricing, lawyer directory, blog, contact, and legal pages stay as they are.

## Pages with a keyword

One keyword per page. Secondaries are queries whose parent topic is this page, or a narrower phrase the SERP treats as the same question. Volume is the 12-month average.

### `/knowledgebase/acts/pakistan-penal-code`

Readable statute, not an essay. The SERP for "pakistan penal code" on 29 Nov 2026 is the official PDF, Pakistan Code, and copies of the Act. "ppc" was not pulled as its own SERP. It is the parent topic of "pakistan penal code", so this page is the one that should hold both.

| | |
| --- | --- |
| Main keyword | ppc |
| Volume / latest month | 5,800 / 5,813 |
| KD / TP | 13 / 2,100 |
| Secondary | pakistan penal code (700, KD 14, TP 1,900); ppc full form (250, KD 0, TP 2,100, parent "ppc") |
| Title (45) | Pakistan Penal Code (PPC), section by section |
| Meta (114) | Read the Pakistan Penal Code in plain language, section by section, with the official text beside the explanation. |
| H1 | Pakistan Penal Code |

### `/knowledgebase/guides/section-420`

SERP on 11 Dec 2026 is explainers (Galaxy, Pakistan Law Bot, cheating write-ups) plus the statute. A short guide that quotes the section matches. TP was not returned.

| | |
| --- | --- |
| Main keyword | 420 ppc |
| Volume / latest month | 400 / 399 |
| KD / TP | 0 / not returned |
| Secondary | section 420 (100, KD 0, TP 70, parent "420 case in pakistan"); section 420 ppc (200, KD and TP not returned) |
| Title (37) | Section 420 PPC: cheating in Pakistan |
| Meta (120) | What section 420 of the Pakistan Penal Code covers, the punishment, and how a cheating case is described in the statute. |
| H1 | Section 420 of the Pakistan Penal Code |

### `/knowledgebase/guides/nikah-nama`

SERP on 10 Dec 2026 is column-by-column explainers and registration guides. Position 4 is a template pinboard, so the page should explain the columns, not offer a blank decorative form.

| | |
| --- | --- |
| Main keyword | nikah nama |
| Volume / latest month | 5,400 / 5,462 |
| KD / TP | 0 / 2,400 |
| Secondary | haq mehr (100, KD 0, TP 300). Parent is "haq mehar in islam", which is wider than the form. Mention it on this page. Do not open a second page for it yet. |
| Title (40) | Nikah nama in Pakistan, column by column |
| Meta (105) | What the nikah nama columns ask for, how haq mehr is written, and how the form is registered in Pakistan. |
| H1 | The nikah nama in Pakistan |

### `/knowledgebase/guides/divorce`

SERP on 5 Dec 2026 is procedure articles, and several of them cover khula in the same piece. Khula gets its own section on this page, not its own URL.

| | |
| --- | --- |
| Main keyword | divorce procedure in pakistan |
| Volume / latest month | 80 / 84 |
| KD / TP | 1 / 300 |
| Secondary | khula procedure in pakistan (150, KD 0, TP 90); khula (350, KD 0, TP 20, parent is the procedure query); divorce in pakistan (40, KD 1, TP 30) |
| Title (39) | Divorce and khula procedure in Pakistan |
| Meta (106) | How talaq and khula proceed in Pakistan, which papers are involved, and which statute the steps come from. |
| H1 | Divorce and khula in Pakistan |

The khula procedure SERP was not pulled on its own. It is folded in because the divorce SERP already mixes the two.

### `/knowledgebase/guides/inheritance`

SERP on 30 Nov 2026 is law-firm explainers plus the Succession Act PDF. The page explains who inherits and cites the Act.

| | |
| --- | --- |
| Main keyword | inheritance law in pakistan |
| Volume / latest month | 100 / 113 |
| KD / TP | 1 / 40 |
| Secondary | succession act 1925 (80, KD and TP not returned) |
| Title (41) | Inheritance law in Pakistan after a death |
| Meta (99) | Who inherits under Pakistani law, how shares are described, and where the Succession Act 1925 fits. |
| H1 | Inheritance in Pakistan |

### `/knowledgebase/drafts/legal-notice`

SERP on 18 Nov 2026 is sample PDFs and one format explainer. That is a draft, so it lives under drafts rather than guides.

| | |
| --- | --- |
| Main keyword | legal notice format pakistan |
| Volume / latest month | 80 / 48 |
| KD / TP | 0 / 100 |
| Secondary | legal notice (350, KD 0, TP 100, parent "legal notice format") |
| Title (36) | Legal notice format used in Pakistan |
| Meta (95) | A legal notice format for Pakistan, what the notice should say, and a draft you can start from. |
| H1 | Legal notice format |

### `/knowledgebase/guides/minimum-wage`

SERP on 4 Dec 2026 is rate pages, a calculator, the Punjab notification, and the Minimum Wages Ordinance. The page should lead with the rate and the notification. It is not a long essay.

| | |
| --- | --- |
| Main keyword | minimum wage in pakistan |
| Volume / latest month | 1,400 / 1,320 |
| KD / TP | 1 / 700 |
| Secondary | minimum wage pakistan (100, KD 3, TP 700, parent is the longer query) |
| Title (37) | Minimum wage in Pakistan, by province |
| Meta (110) | The current minimum wage figures used in Pakistan, the official notification, and the Minimum Wages Ordinance. |
| H1 | Minimum wage in Pakistan |

### `/knowledgebase/acts/contract-act-1872`

SERP on 24 Nov 2026 is Pakistan Code, the Punjab Code PDF, and other copies of the Act. Same kind of page as the Penal Code.

| | |
| --- | --- |
| Main keyword | contract act 1872 |
| Volume / latest month | 200 / 210 |
| KD / TP | 0 / 70 |
| Secondary | none assigned |
| Title (42) | Contract Act, 1872, as applied in Pakistan |
| Meta (103) | Read the Contract Act, 1872 in plain language, with the official text, for agreements made in Pakistan. |
| H1 | The Contract Act, 1872 |

These eight pages are the search bet. Combined 12-month volume of the eight main keywords is 13,460. That sum double-counts people who search more than one of them, so it is not a traffic forecast. The two large, low-difficulty queries are "nikah nama" (KD 0, TP 2,400) and "minimum wage in pakistan" (KD 1, TP 700). "ppc" is the head term (KD 13, TP 2,100) and has to be a real statute page because that is what the SERP is.

## Pages kept, no new keyword

Ahrefs did not return a Pakistan query whose SERP is this product. "ai lawyer pakistan" is volume 20, latest month 9, and KD and TP were not returned. It is not assigned. US "ai lawyer" is volume 5,600, KD 29, and the SERP is US products. It is not assigned either.

| URL | Keep | Note |
| --- | --- | --- |
| `/` | Yes | Current title is "QanoonMate - AI-Powered Legal Platform for Pakistan" (51 characters). Current description leads with lawyers and says "Pakistan's largest legal database". That claim is not verified. Proposed title, 41 characters: "QanoonMate, cited answers on Pakistan law". Proposed meta, 158 characters: "Search Pakistan's statutes and judgments, ask a question, and get an answer that cites the source. Credits pay for the AI steps. Booking a lawyer is optional." Proposed H1: "Ask about Pakistani law and see the source". |
| `/chatbot` | Yes | Current title claims "instant legal advice". Advice is a stronger claim than a cited answer. Leave the URL. Rewrite the title when the page is edited. No separate keyword. |
| `/pricing` | Yes | Current title already says pay only for what you use, and the description says no subscription. That matches credits. No search keyword. |
| `/knowledgebase` and the six index URLs | Yes | Indexes for the pages above. No keyword of their own. |
| `/blogs` | Yes | Cluster plan is the next phase. No keyword on the index. |
| `/summarizers` | Yes | Product page for document summary. No keyword assigned. |
| `/lawyers` | Yes | Stays available. Do not point the home H1 or the main nav at it. |
| `/contact`, `/privacy-policy`, `/terms-of-services` | Yes | No keyword. |
| `/about` | New | Footer already links here and the page does not exist. No keyword. Title, 36 characters: "About QanoonMate and what it answers". Meta, 129 characters: "QanoonMate answers questions on Pakistani law and cites the statute or judgment. You pay with credits. A lawyer list is optional." H1: "About QanoonMate". |
| `/compare`, `/compare/digilawyer`, `/compare/pakistan-law-site` | New | Sales pages. The brand queries belong to those sites, so no keyword is assigned. Do not expect these URLs to outrank their homepages. |

## What this does not include

- No US law pages. US numbers were used to see which product phrases are American, then dropped.
- No use-case hub. Rent, FIR, and cheque queries came back at volume 0 or without a difficulty score. Cheque questions that do have volume sit on the section 420 guide.
- No blog articles yet. If this structure is approved, the next plan is one cluster per guide above, plus the two Acts. That is 7 clusters, well under 150 articles, and it does not add a template.
- AI citations were not pulled. Brand Radar was not run.
- DigiLawyer's paid credit prices, LawGPT's live beta terms, Pakistan Law Bot's prices, and Legora's top pages were not collected.
