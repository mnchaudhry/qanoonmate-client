import { CONTACT_HREFS, SITE_HREFS as H } from '../site-links.constants';
import type { SiteContactItem, SiteLink, SiteLinkColumn, SiteNavMenu } from '../site-links.types';

export const NAV_MENUS: SiteNavMenu[] = [
  {
    id: 'features',
    label: 'Features',
    hubHref: H.features,
    columns: [
      {
        title: 'What QanoonMate does',
        links: [
          { label: 'Legal AI chat', href: H.legalAiChat, description: 'Ask about Pakistani law and get an answer that names the law.' },
          { label: 'Document summarizer', href: H.documentSummarizer, description: 'Upload a judgment or contract and read a short summary.' },
          { label: 'Legal drafting', href: H.legalDrafting, description: 'Draft letters, deeds and notices from your details.' },
          { label: 'Case law search', href: H.caseLawSearch, description: 'Find judgments by topic, court or citation.' },
        ],
      },
      {
        title: 'Who it is for',
        href: H.useCases,
        links: [
          { label: 'Lawyers', href: H.forLawyers },
          { label: 'Law students', href: H.forLawStudents },
          { label: 'Businesses', href: H.forBusinesses },
          { label: 'Individuals', href: H.forIndividuals },
        ],
      },
    ],
    allLink: { label: 'See all features', href: H.features },
  },
  {
    id: 'library',
    label: 'Law library',
    hubHref: H.acts,
    columns: [
      {
        title: 'Read the law',
        links: [
          { label: 'Acts', href: H.acts, description: 'Every Act in the library, section by section.' },
          { label: 'Case laws', href: H.caseLaws, description: 'Judgments from the Supreme Court and High Courts.' },
          { label: 'Legal dictionary', href: H.legalDictionary, description: 'Legal terms explained in plain words.' },
        ],
      },
      {
        title: 'Popular Acts',
        href: H.acts,
        links: [
          { label: 'Pakistan Penal Code', href: H.ppc },
          { label: 'Code of Criminal Procedure', href: H.crpc },
          { label: 'Code of Civil Procedure', href: H.cpc },
          { label: 'Constitution of Pakistan', href: H.constitution },
          { label: 'Income Tax Ordinance 2001', href: H.incomeTaxOrdinance },
        ],
      },
    ],
    allLink: { label: 'Browse all Acts', href: H.acts },
  },
  {
    id: 'resources',
    label: 'Resources',
    hubHref: H.guides,
    columns: [
      {
        title: 'Guides',
        href: H.guides,
        links: [
          { label: 'Nikah nama', href: H.nikahNama },
          { label: 'E-stamp paper', href: H.eStampPaper },
          { label: 'Bail', href: H.bail },
          { label: 'Succession certificate', href: H.successionCertificate },
          { label: 'NTN registration', href: H.ntnRegistration },
        ],
      },
      {
        title: 'Templates',
        href: H.templates,
        links: [
          { label: 'Resignation letter', href: H.resignationLetter },
          { label: 'Experience letter', href: H.experienceLetter },
          { label: 'Affidavit', href: H.affidavit },
          { label: 'Rent agreement', href: H.rentAgreement },
          { label: 'Legal notice', href: H.legalNotice },
        ],
      },
      {
        title: 'Tools',
        href: H.tools,
        links: [
          { label: 'Salary tax calculator', href: H.salaryTaxCalculator },
          { label: 'Inheritance calculator', href: H.inheritanceCalculator },
          { label: 'Gratuity calculator', href: H.gratuityCalculator },
        ],
      },
    ],
    allLink: { label: 'Browse all guides', href: H.guides },
  },
];

export const NAV_LINKS: SiteLink[] = [
  { label: 'Blog', href: H.blogs },
  { label: 'Lawyers', href: H.lawyers },
  { label: 'Pricing', href: H.pricing },
];

export const NAV_ACTIONS = {
  signIn: { label: 'Sign in', href: H.signIn },
  signUp: { label: 'Get started', href: H.signUp },
};

export const FOOTER_DESCRIPTION = 'Answers on Pakistani law that name the Act or the judgment, with the law itself free to read.';

export const FOOTER_COLUMNS: SiteLinkColumn[] = [
  {
    title: 'Product',
    href: H.features,
    links: [
      { label: 'Legal AI chat', href: H.legalAiChat },
      { label: 'Document summarizer', href: H.documentSummarizer },
      { label: 'Legal drafting', href: H.legalDrafting },
      { label: 'Case law search', href: H.caseLawSearch },
      { label: 'Pricing', href: H.pricing },
      { label: 'Find a lawyer', href: H.lawyers },
    ],
  },
  {
    title: 'Law library',
    href: H.acts,
    links: [
      { label: 'All Acts', href: H.acts },
      { label: 'Pakistan Penal Code', href: H.ppc },
      { label: 'Code of Criminal Procedure', href: H.crpc },
      { label: 'Constitution of Pakistan', href: H.constitution },
      { label: 'Case laws', href: H.caseLaws },
      { label: 'Legal dictionary', href: H.legalDictionary },
    ],
  },
  {
    title: 'Guides',
    href: H.guides,
    links: [
      { label: 'Nikah nama', href: H.nikahNama },
      { label: 'E-stamp paper', href: H.eStampPaper },
      { label: 'Bail', href: H.bail },
      { label: 'Succession certificate', href: H.successionCertificate },
      { label: 'NTN registration', href: H.ntnRegistration },
      { label: 'Company registration', href: H.companyRegistration },
    ],
  },
  {
    title: 'Templates',
    href: H.templates,
    links: [
      { label: 'Resignation letter', href: H.resignationLetter },
      { label: 'Experience letter', href: H.experienceLetter },
      { label: 'Affidavit', href: H.affidavit },
      { label: 'Rent agreement', href: H.rentAgreement },
      { label: 'Power of attorney', href: H.powerOfAttorney },
      { label: 'Legal notice', href: H.legalNotice },
    ],
  },
  {
    title: 'Tools',
    href: H.tools,
    links: [
      { label: 'Salary tax calculator', href: H.salaryTaxCalculator },
      { label: 'Inheritance calculator', href: H.inheritanceCalculator },
      { label: 'Gratuity calculator', href: H.gratuityCalculator },
    ],
  },
  {
    title: 'Who it is for',
    href: H.useCases,
    links: [
      { label: 'Lawyers', href: H.forLawyers },
      { label: 'Law students', href: H.forLawStudents },
      { label: 'Businesses', href: H.forBusinesses },
      { label: 'Individuals', href: H.forIndividuals },
    ],
  },
  {
    title: 'Compare',
    href: H.compare,
    links: [
      { label: 'QanoonMate vs DigiLawyer', href: H.vsDigilawyer },
      { label: 'QanoonMate vs Pakistan Law Site', href: H.vsPakistanLawSite },
      { label: 'QanoonMate vs Pakistan Law Bot', href: H.vsPakistanLawBot },
      { label: 'QanoonMate vs QanoonAI', href: H.vsQanoonai },
      { label: 'QanoonMate vs ChatGPT', href: H.vsChatgpt },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: H.about },
      { label: 'Blog', href: H.blogs },
      { label: 'Contact', href: H.contact },
      { label: 'Privacy policy', href: H.privacyPolicy },
      { label: 'Terms of service', href: H.termsOfServices },
    ],
  },
];

export const FOOTER_CONTACT: SiteContactItem[] = [
  { kind: 'email', text: 'contact@qanoonmate.com', href: CONTACT_HREFS.email },
  { kind: 'phone', text: '+92 370 6888216', href: CONTACT_HREFS.phone },
  { kind: 'address', text: 'Islamabad, Pakistan' },
];
