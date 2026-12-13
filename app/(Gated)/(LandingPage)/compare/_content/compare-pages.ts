import { COMPARE_CHATGPT } from "./chatgpt.copy";
import { COMPARE_HUB } from "./compare.copy";
import { COMPARE_DIGILAWYER } from "./digilawyer.copy";
import { COMPARE_PAKISTAN_LAW_BOT } from "./pakistan-law-bot.copy";
import { COMPARE_PAKISTAN_LAW_SITE } from "./pakistan-law-site.copy";
import { COMPARE_QANOONAI } from "./qanoonai.copy";

export const COMPARE_HUB_PAGE = COMPARE_HUB;

export const COMPARE_DETAIL_PAGES = [COMPARE_DIGILAWYER, COMPARE_PAKISTAN_LAW_SITE, COMPARE_PAKISTAN_LAW_BOT, COMPARE_QANOONAI, COMPARE_CHATGPT];

export const getComparePage = (slug: string) => COMPARE_DETAIL_PAGES.find((page) => page.slug === slug);
