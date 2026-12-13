import { CASE_LAW_SEARCH } from "./case-law-search.copy";
import { DOCUMENT_SUMMARIZER } from "./document-summarizer.copy";
import { FEATURES_HUB } from "./features-hub.copy";
import { LEGAL_AI_CHAT } from "./legal-ai-chat.copy";
import { LEGAL_DRAFTING } from "./legal-drafting.copy";

export const FEATURES_HUB_PAGE = FEATURES_HUB;

export const FEATURE_DETAIL_PAGES = [LEGAL_AI_CHAT, DOCUMENT_SUMMARIZER, LEGAL_DRAFTING, CASE_LAW_SEARCH];

export const getFeaturePage = (slug: string) => FEATURE_DETAIL_PAGES.find((page) => page.slug === slug);
