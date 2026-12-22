export type SiteShareImage = { url: string; width?: number; height?: number; alt: string };

export type SitePageMetadataInput = { title: string; description: string; path: string; image?: SiteShareImage };

export type SiteBreadcrumbStep = { name: string; path: string };
