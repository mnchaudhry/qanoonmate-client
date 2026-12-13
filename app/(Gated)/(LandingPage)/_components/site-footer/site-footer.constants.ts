import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { SOCIAL_HREFS } from '../site-links/site-links.constants';

export const FOOTER_SOCIALS = [
  { id: 'facebook', label: 'Facebook', href: SOCIAL_HREFS.facebook, icon: Facebook },
  { id: 'instagram', label: 'Instagram', href: SOCIAL_HREFS.instagram, icon: Instagram },
  { id: 'x', label: 'X', href: SOCIAL_HREFS.x, icon: Twitter },
  { id: 'linkedin', label: 'LinkedIn', href: SOCIAL_HREFS.linkedin, icon: Linkedin },
] as const;

export const CONTACT_ICONS = { email: Mail, phone: Phone, address: MapPin } as const;
