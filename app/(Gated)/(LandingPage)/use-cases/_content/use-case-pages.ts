import { FOR_BUSINESSES } from "./businesses.copy";
import { USE_CASES_HUB } from "./hub.copy";
import { FOR_INDIVIDUALS } from "./individuals.copy";
import { FOR_LAW_STUDENTS } from "./law-students.copy";
import { FOR_LAWYERS } from "./lawyers.copy";

export const USE_CASES_HUB_PAGE = USE_CASES_HUB;

export const USE_CASE_DETAIL_PAGES = [FOR_LAWYERS, FOR_LAW_STUDENTS, FOR_BUSINESSES, FOR_INDIVIDUALS];

export const getUseCasePage = (slug: string) => USE_CASE_DETAIL_PAGES.find((page) => page.slug === slug);
