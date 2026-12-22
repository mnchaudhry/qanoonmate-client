import { SITE_ORIGIN } from "@/lib/site-metadata.constants";
import { assetUrl } from "@/lib/assets";

export const organizationStructuredData = {
  "@type": "Organization",
  name: "QanoonMate",
  url: SITE_ORIGIN,
  logo: assetUrl("brand/logo.png"),
  description: "Pakistan's leading legal tech platform providing AI-driven legal solutions, lawyer consultations, and comprehensive legal database access.",
  contactPoint: { "@type": "ContactPoint", telephone: "+92-XXX-XXXXXXX", contactType: "customer service", availableLanguage: ["English", "Urdu"] },
  address: { "@type": "PostalAddress", addressCountry: "Pakistan", addressLocality: "Karachi" },
  sameAs: ["https://facebook.com/qanoonmate", "https://twitter.com/qanoonmate", "https://linkedin.com/company/qanoonmate"],
};

export const websiteStructuredData = {
  "@type": "WebSite",
  name: "QanoonMate",
  url: SITE_ORIGIN,
  description: "AI-powered legal platform for Pakistan providing instant legal advice, lawyer consultations, and comprehensive legal database.",
  potentialAction: { "@type": "SearchAction", target: `${SITE_ORIGIN}/search?q={search_term_string}`, "query-input": "required name=search_term_string" },
};

export const legalServiceStructuredData = {
  "@type": "LegalService",
  name: "QanoonMate Legal Services",
  description: "Comprehensive legal services including AI legal assistance, lawyer consultations, document drafting, and legal research.",
  provider: { "@type": "Organization", name: "QanoonMate" },
  areaServed: "Pakistan",
  serviceType: ["Legal Consultation", "Document Drafting", "Legal Research", "AI Legal Assistance", "Case Law Analysis"],
};
