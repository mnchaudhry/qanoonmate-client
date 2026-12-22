import type { Metadata } from "next";
import { SITE_BRAND, SITE_ORIGIN, SITE_SHARE_IMAGE, SITE_TITLE_LIMIT } from "./site-metadata.constants";
import type { SiteBreadcrumbStep, SitePageMetadataInput } from "./site-metadata.types";

export const siteTitle = (title: string) => (title.includes(SITE_BRAND) || `${title} | ${SITE_BRAND}`.length > SITE_TITLE_LIMIT ? { absolute: title } : title);

export const sitePageMetadata = ({ title, description, path, image = SITE_SHARE_IMAGE }: SitePageMetadataInput): Metadata => ({
  title: siteTitle(title),
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
});

export const siteBreadcrumb = (trail: SiteBreadcrumbStep[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "" }, ...trail].map((step, index) => ({ "@type": "ListItem", position: index + 1, name: step.name, item: `${SITE_ORIGIN}${step.path}` })),
});
