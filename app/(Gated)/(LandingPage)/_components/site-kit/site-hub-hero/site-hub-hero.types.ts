import type { SiteLink } from "../site-kit.types";

export interface SiteHubHeroProps {
  crumb: string;
  title: string;
  lead: string;
  primary?: SiteLink;
  secondary?: SiteLink;
}
