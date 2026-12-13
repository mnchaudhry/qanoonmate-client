export interface Organization {
  "@type": "Organization";
  name: string;
  url: string;
  logo: string;
  description: string;
  contactPoint: { "@type": "ContactPoint"; telephone: string; contactType: string; availableLanguage: string[] };
  address: { "@type": "PostalAddress"; addressCountry: string; addressLocality: string };
  sameAs: string[];
}

export interface WebSite {
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  potentialAction: { "@type": "SearchAction"; target: string; "query-input": string };
}

export interface LegalService {
  "@type": "LegalService";
  name: string;
  description: string;
  provider: { "@type": "Organization"; name: string };
  areaServed: string;
  serviceType: string[];
}

export interface Article {
  "@type": "Article";
  headline: string;
  description: string;
  author: { "@type": "Person" | "Organization"; name: string };
  publisher: { "@type": "Organization"; name: string; logo: { "@type": "ImageObject"; url: string } };
  datePublished: string;
  dateModified: string;
  mainEntityOfPage: string;
  image: string;
}

export interface Lawyer {
  "@type": "Person";
  name: string;
  jobTitle: string;
  description: string;
  image: string;
  url: string;
  knowsAbout: string[];
  memberOf: { "@type": "Organization"; name: string };
  address: { "@type": "PostalAddress"; addressCountry: string; addressLocality: string };
}
