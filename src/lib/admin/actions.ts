import { createServerFn } from "@tanstack/react-start";
import { requireAdmin } from "./middleware";
import * as db from "../db/queries";

// ---------- Dashboard ----------
export const adminGetDashboardCounts = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getDashboardCounts());

// Diagnostic only — reads env vars directly (never persisted to the DB), so the admin can see
// where lead notification emails go without needing server/SSH access.
export const adminGetEmailConfig = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => ({
    leadNotifyEmail: process.env.LEAD_NOTIFY_EMAIL || null,
    smtpUser: process.env.SMTP_USER || null,
    smtpHost: process.env.SMTP_HOST || null,
    smtpConfigured: Boolean(
      process.env.SMTP_HOST && process.env.SMTP_PORT && process.env.SMTP_USER && process.env.SMTP_PASSWORD
    ),
  }));

// ---------- Site settings ----------
export const adminGetSiteSettings = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getSiteSettings());

export const adminUpdateSiteSettings = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: db.SiteSettings) => data)
  .handler(({ data }) => db.updateSiteSettings(data));

export const adminGetSiteContacts = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getSiteContacts());

export const adminUpsertSiteContact = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.SiteContact, "id"> & { id?: number }) => data)
  .handler(({ data }) => db.upsertSiteContact(data));

export const adminDeleteSiteContact = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteSiteContact(data.id));

// ---------- Header / footer ----------
export const adminGetNavLinks = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getNavLinks());

export const adminUpsertNavLink = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.NavLink, "id"> & { id?: number }) => data)
  .handler(({ data }) => db.upsertNavLink(data));

export const adminDeleteNavLink = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteNavLink(data.id));

export const adminGetFooterShippingLines = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getFooterShippingLines());

export const adminSetFooterShippingLines = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { lines: string[] }) => data)
  .handler(({ data }) => db.setFooterShippingLines(data.lines));

export const adminGetHeaderFooterSettings = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getHeaderFooterSettings());

export const adminUpdateHeaderFooterSettings = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { footerTagline: string }) => data)
  .handler(({ data }) => db.updateHeaderFooterSettings(data.footerTagline));

// ---------- SEO defaults ----------
export const adminGetSeoDefaults = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getSeoDefaults());

export const adminUpdateSeoDefaults = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: db.SeoDefaults) => data)
  .handler(({ data }) => db.updateSeoDefaults(data));

// ---------- Pages ----------
export const adminGetAllPages = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getAllPages());

export const adminUpdatePage = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.PageRow, "id"> & { id: number }) => data)
  .handler(({ data }) => db.updatePage(data));

// ---------- Redirects ----------
export const adminGetAllRedirects = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getAllRedirects());

export const adminUpsertRedirect = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.Redirect, "id"> & { id?: number }) => data)
  .handler(({ data }) => db.upsertRedirect(data));

export const adminDeleteRedirect = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteRedirect(data.id));

// ---------- Sitemap ----------
export const adminGetAllSitemapEntries = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getAllSitemapEntries());

export const adminUpsertSitemapEntry = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.SitemapEntry, "id"> & { id?: number }) => data)
  .handler(({ data }) => db.upsertSitemapEntry(data));

export const adminDeleteSitemapEntry = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteSitemapEntry(data.id));

// ---------- Robots.txt ----------
export const adminGetRobotsTxt = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getRobotsTxt());

export const adminUpdateRobotsTxt = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { content: string }) => data)
  .handler(({ data }) => db.updateRobotsTxt(data.content));

// ---------- Head tags ----------
export const adminGetAllHeadTags = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getAllHeadTags());

export const adminUpsertHeadTag = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.HeadTag, "id"> & { id?: number }) => data)
  .handler(({ data }) => db.upsertHeadTag(data));

export const adminDeleteHeadTag = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteHeadTag(data.id));

// ---------- Leads ----------
export const adminGetAllLeads = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getAllLeads());

export const adminUpdateLeadStatus = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number; status: "new" | "contacted" }) => data)
  .handler(({ data }) => db.updateLeadStatus(data.id, data.status));

export const adminDeleteLead = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteLead(data.id));

// ---------- Testimonials ----------
export const adminGetAllTestimonials = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(() => db.getAllTestimonials());

export const adminUpsertTestimonial = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: Omit<db.Testimonial, "id"> & { id?: number }) => data)
  .handler(({ data }) => db.upsertTestimonial(data));

export const adminDeleteTestimonial = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .validator((data: { id: number }) => data)
  .handler(({ data }) => db.deleteTestimonial(data.id));
