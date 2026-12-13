export interface SiteLink {
  label: string;
  href: string;
  description?: string;
}

export interface SiteLinkColumn {
  title: string;
  href?: string;
  links: SiteLink[];
}

export interface SiteNavMenu {
  id: string;
  label: string;
  hubHref: string;
  columns: SiteLinkColumn[];
  allLink: SiteLink;
}

export interface SiteContactItem {
  kind: "email" | "phone" | "address";
  text: string;
  href?: string;
}
