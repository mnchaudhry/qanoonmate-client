import { SOCIAL_HREFS } from "../site-links/site-links.constants";

export const FOOTER_SOCIALS = [
  { id: "facebook", label: "Facebook", href: SOCIAL_HREFS.facebook },
  { id: "instagram", label: "Instagram", href: SOCIAL_HREFS.instagram },
  { id: "x", label: "X", href: SOCIAL_HREFS.x },
  { id: "linkedin", label: "LinkedIn", href: SOCIAL_HREFS.linkedin },
] as const;
