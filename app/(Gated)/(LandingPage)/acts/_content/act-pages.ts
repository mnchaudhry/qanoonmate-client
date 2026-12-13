import type { ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import { PAKISTAN_PENAL_CODE } from "./pakistan-penal-code.copy";

export const ACT_PAGES: ActPageContent[] = [PAKISTAN_PENAL_CODE];

export const getActPage = (slug: string) => ACT_PAGES.find((page) => page.slug === slug);
