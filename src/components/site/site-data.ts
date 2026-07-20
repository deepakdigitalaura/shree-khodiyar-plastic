import type { SiteSettings, SiteContact, NavLink, Testimonial } from "@/lib/db/queries";

export type SiteData = {
  settings: SiteSettings;
  contacts: SiteContact[];
  navLinks: NavLink[];
  footerShippingLines: string[];
  footerTagline: string;
  testimonials: Testimonial[];
};
