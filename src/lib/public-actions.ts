// Server-fn wrappers for public (unauthenticated) reads used by page loaders/head().
// Unlike src/lib/admin/actions.ts these have no auth middleware, but going through
// createServerFn (instead of importing src/lib/db/queries directly) keeps mysql2 and
// the rest of the DB layer out of the client bundle for regular page routes.
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import * as db from "./db/queries";
import { notifyNewLead } from "./email";

export const getPageMetaFn = createServerFn({ method: "GET" })
  .validator((path: string) => path)
  .handler(({ data }) => db.getResolvedPageMeta(data));

export const getSiteDataFn = createServerFn({ method: "GET" }).handler(async () => {
  const [settings, contacts, navLinks, footerShippingLines, headerFooterSettings, testimonials] =
    await Promise.all([
      db.getSiteSettings(),
      db.getSiteContacts(),
      db.getNavLinks(),
      db.getFooterShippingLines(),
      db.getHeaderFooterSettings(),
      db.getPublishedTestimonials(),
    ]);
  return {
    settings,
    contacts,
    navLinks,
    footerShippingLines,
    footerTagline: headerFooterSettings.footerTagline,
    testimonials,
  };
});

export const getSiteSettingsFn = createServerFn({ method: "GET" }).handler(() =>
  db.getSiteSettings()
);

export const getActiveRedirectForFn = createServerFn({ method: "GET" })
  .validator((path: string) => path)
  .handler(({ data }) => db.getActiveRedirectFor(data));

const leadSchema = z.object({
  name: z.string().trim().min(1).max(255),
  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => /^[6-9]\d{9}$/.test(v), "Invalid 10-digit Indian mobile number"),
  business: z.string().trim().min(1).max(255),
  city: z.string().trim().min(1).max(100),
  requirement: z.string().trim().min(1).max(100),
  message: z.string().trim().max(2000).optional(),
});

export const submitLeadFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const id = await db.createLead({
      name: data.name,
      phone: data.phone,
      business: data.business,
      city: data.city,
      requirement: data.requirement,
      message: data.message || null,
    });
    // Best-effort: a lead is saved regardless of whether the notification email succeeds.
    notifyNewLead({ id, ...data, message: data.message || null }).catch((err) => {
      console.error("[leads] notification email failed:", err);
    });
    return { id };
  });

export const getRootHeadDataFn = createServerFn({ method: "GET" }).handler(async () => {
  const [seoDefaults, headStartTags, headEndTags] = await Promise.all([
    db.getSeoDefaults(),
    db.getActiveHeadTags("head_start"),
    db.getActiveHeadTags("head_end"),
  ]);
  return { seoDefaults, headStartTags, headEndTags };
});
