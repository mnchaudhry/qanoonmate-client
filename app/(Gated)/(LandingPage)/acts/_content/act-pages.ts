import type { ActPageContent } from "../../_components/site-kit/act-page/act-page.types";
import { CODE_OF_CIVIL_PROCEDURE } from "./code-of-civil-procedure.copy";
import { CODE_OF_CRIMINAL_PROCEDURE } from "./code-of-criminal-procedure.copy";
import { COMPANIES_ACT } from "./companies-act-2017.copy";
import { CONSTITUTION_OF_PAKISTAN } from "./constitution-of-pakistan.copy";
import { CONTRACT_ACT } from "./contract-act-1872.copy";
import { INCOME_TAX_ORDINANCE } from "./income-tax-ordinance-2001.copy";
import { PAKISTAN_PENAL_CODE } from "./pakistan-penal-code.copy";
import { PREVENTION_OF_ELECTRONIC_CRIMES } from "./peca-2016.copy";

export const ACT_PAGES: ActPageContent[] = [
  PAKISTAN_PENAL_CODE,
  CODE_OF_CRIMINAL_PROCEDURE,
  CODE_OF_CIVIL_PROCEDURE,
  CONSTITUTION_OF_PAKISTAN,
  INCOME_TAX_ORDINANCE,
  COMPANIES_ACT,
  CONTRACT_ACT,
  PREVENTION_OF_ELECTRONIC_CRIMES,
];

export const getActPage = (slug: string) => ACT_PAGES.find((page) => page.slug === slug);
