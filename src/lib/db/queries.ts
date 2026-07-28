// Server-only data-access layer. All functions here run on the server
// (called from createServerFn bodies or route server.handlers), never from the client bundle.
import type { RowDataPacket } from "mysql2";
import { getPool } from "./client";

// ---------- Site settings ----------

export type SiteSettings = {
  name: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappNumber: string;
  address: { line1: string; line2: string; city: string; region: string; country: string };
  shippingScope: string;
};

export async function getSiteSettings(): Promise<SiteSettings> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM site_settings WHERE id = 1"
  );
  const r = rows[0];
  return {
    name: r.name,
    phoneDisplay: r.phone_display,
    phoneTel: r.phone_tel,
    whatsappNumber: r.whatsapp_number,
    address: {
      line1: r.address_line1,
      line2: r.address_line2,
      city: r.city,
      region: r.region,
      country: r.country,
    },
    shippingScope: r.shipping_scope,
  };
}

export async function updateSiteSettings(s: SiteSettings) {
  await getPool().query(
    `UPDATE site_settings SET name=?, phone_display=?, phone_tel=?, whatsapp_number=?,
      address_line1=?, address_line2=?, city=?, region=?, country=?, shipping_scope=? WHERE id=1`,
    [
      s.name,
      s.phoneDisplay,
      s.phoneTel,
      s.whatsappNumber,
      s.address.line1,
      s.address.line2,
      s.address.city,
      s.address.region,
      s.address.country,
      s.shippingScope,
    ]
  );
}

// ---------- Site contacts ----------

export type SiteContact = { id: number; name: string; phoneDisplay: string; phoneTel: string };

export async function getSiteContacts(): Promise<SiteContact[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT id, name, phone_display, phone_tel FROM site_contacts ORDER BY sort_order"
  );
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    phoneDisplay: r.phone_display,
    phoneTel: r.phone_tel,
  }));
}

export async function upsertSiteContact(c: Omit<SiteContact, "id"> & { id?: number }) {
  if (c.id) {
    await getPool().query(
      "UPDATE site_contacts SET name=?, phone_display=?, phone_tel=? WHERE id=?",
      [c.name, c.phoneDisplay, c.phoneTel, c.id]
    );
  } else {
    await getPool().query(
      "INSERT INTO site_contacts (name, phone_display, phone_tel) VALUES (?, ?, ?)",
      [c.name, c.phoneDisplay, c.phoneTel]
    );
  }
}

export async function deleteSiteContact(id: number) {
  await getPool().query("DELETE FROM site_contacts WHERE id=?", [id]);
}

// ---------- Header / footer ----------

export type NavLink = { id: number; label: string; href: string; sortOrder: number };

export async function getNavLinks(): Promise<NavLink[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT id, label, href, sort_order FROM nav_links ORDER BY sort_order"
  );
  return rows.map((r) => ({ id: r.id, label: r.label, href: r.href, sortOrder: r.sort_order }));
}

export async function upsertNavLink(l: Omit<NavLink, "id"> & { id?: number }) {
  if (l.id) {
    await getPool().query("UPDATE nav_links SET label=?, href=?, sort_order=? WHERE id=?", [
      l.label,
      l.href,
      l.sortOrder,
      l.id,
    ]);
  } else {
    await getPool().query("INSERT INTO nav_links (label, href, sort_order) VALUES (?, ?, ?)", [
      l.label,
      l.href,
      l.sortOrder,
    ]);
  }
}

export async function deleteNavLink(id: number) {
  await getPool().query("DELETE FROM nav_links WHERE id=?", [id]);
}

export async function getFooterShippingLines(): Promise<string[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT text FROM footer_shipping_lines ORDER BY sort_order"
  );
  return rows.map((r) => r.text);
}

export async function setFooterShippingLines(lines: string[]) {
  const pool = getPool();
  await pool.query("DELETE FROM footer_shipping_lines");
  if (lines.length === 0) return;
  const values = lines.map((text, i) => [text, i]);
  await pool.query("INSERT INTO footer_shipping_lines (text, sort_order) VALUES ?", [values]);
}

export async function getHeaderFooterSettings(): Promise<{ footerTagline: string }> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT footer_tagline FROM header_footer_settings WHERE id = 1"
  );
  return { footerTagline: rows[0]?.footer_tagline ?? "" };
}

export async function updateHeaderFooterSettings(footerTagline: string) {
  await getPool().query("UPDATE header_footer_settings SET footer_tagline=? WHERE id=1", [
    footerTagline,
  ]);
}

// ---------- SEO defaults ----------

export type SeoDefaults = {
  titleSuffix: string;
  defaultDescription: string;
  defaultOgImage: string;
  twitterHandle: string;
  defaultRobots: string;
  googleSiteVerification: string;
  bingSiteVerification: string;
  headCode: string;
  bodyCode: string;
};

// One-time, self-healing migration for the head_code/body_code columns added for the Quick
// Snippets admin feature — needed because this DB's credentials are a Vercel "Encrypted" env
// var, which (by Vercel's design) can never be read back outside the running server, so a
// one-off `node scripts/...` migration can't be run against production from the outside.
let quickSnippetColumnsEnsured = false;
async function ensureQuickSnippetColumns() {
  if (quickSnippetColumnsEnsured) return;
  const pool = getPool();
  const [columns] = await pool.query<RowDataPacket[]>(
    "SELECT COLUMN_NAME FROM information_schema.columns WHERE table_schema = DATABASE() AND table_name = 'seo_defaults'"
  );
  const existing = new Set(columns.map((c) => c.COLUMN_NAME as string));
  if (!existing.has("head_code")) {
    await pool.query("ALTER TABLE seo_defaults ADD COLUMN head_code TEXT");
  }
  if (!existing.has("body_code")) {
    await pool.query("ALTER TABLE seo_defaults ADD COLUMN body_code TEXT");
  }
  quickSnippetColumnsEnsured = true;
}

// One-time, self-healing production fixes — same rationale as ensureQuickSnippetColumns:
// this DB's credentials can't be read back outside the running server, so fixes have to be
// applied from inside the app itself rather than via an external script.
const BROKEN_TITLE_SUFFIX = "Shree Khodiyar Plastics | Acrylic Sheets Manufacturer Ahmedabad";
const FIXED_TITLE_SUFFIX = " | Shree Khodiyar Plastics | Acrylic Sheets Manufacturer Ahmedabad";

const GTM_HEAD_CODE = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WL4RQRBF');</script>
<!-- End Google Tag Manager -->`;

const GTM_BODY_CODE = `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WL4RQRBF"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;

let productionFixesApplied = false;
async function applyOneTimeProductionFixes() {
  if (productionFixesApplied) return;
  await ensureQuickSnippetColumns();
  const pool = getPool();
  // An SEO admin edit set title_suffix to a full title string with no leading separator,
  // so every page's <title> rendered as "{pageTitle}{titleSuffix}" run together with no space.
  await pool.query("UPDATE seo_defaults SET title_suffix = ? WHERE id = 1 AND title_suffix = ?", [
    FIXED_TITLE_SUFFIX,
    BROKEN_TITLE_SUFFIX,
  ]);
  // Seed the GTM install snippets, but only if nobody has set head/body code yet (don't
  // clobber anything entered through the admin UI in the meantime).
  await pool.query(
    "UPDATE seo_defaults SET head_code = ?, body_code = ? WHERE id = 1 AND (head_code IS NULL OR head_code = '') AND (body_code IS NULL OR body_code = '')",
    [GTM_HEAD_CODE, GTM_BODY_CODE]
  );
  productionFixesApplied = true;
}

export async function getSeoDefaults(): Promise<SeoDefaults> {
  await ensureQuickSnippetColumns();
  await applyOneTimeProductionFixes();
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM seo_defaults WHERE id = 1"
  );
  const r = rows[0];
  return {
    titleSuffix: r.title_suffix ?? "",
    defaultDescription: r.default_description ?? "",
    defaultOgImage: r.default_og_image ?? "",
    twitterHandle: r.twitter_handle ?? "",
    defaultRobots: r.default_robots ?? "index, follow",
    googleSiteVerification: r.google_site_verification ?? "",
    bingSiteVerification: r.bing_site_verification ?? "",
    headCode: r.head_code ?? "",
    bodyCode: r.body_code ?? "",
  };
}

export async function updateSeoDefaults(s: SeoDefaults) {
  await ensureQuickSnippetColumns();
  await getPool().query(
    `UPDATE seo_defaults SET title_suffix=?, default_description=?, default_og_image=?,
      twitter_handle=?, default_robots=?, google_site_verification=?, bing_site_verification=?,
      head_code=?, body_code=? WHERE id=1`,
    [
      s.titleSuffix,
      s.defaultDescription,
      s.defaultOgImage,
      s.twitterHandle,
      s.defaultRobots,
      s.googleSiteVerification,
      s.bingSiteVerification,
      s.headCode,
      s.bodyCode,
    ]
  );
}

// ---------- Pages (per-page SEO/schema/head tags) ----------

export type PageRow = {
  id: number;
  path: string;
  title: string | null;
  description: string | null;
  ogImage: string | null;
  canonicalUrl: string | null;
  robotsMeta: string | null;
  schemaJson: unknown | null;
  extraHeadTags: string | null;
};

function rowToPage(r: RowDataPacket): PageRow {
  return {
    id: r.id,
    path: r.path,
    title: r.title,
    description: r.description,
    ogImage: r.og_image,
    canonicalUrl: r.canonical_url,
    robotsMeta: r.robots_meta,
    schemaJson: r.schema_json,
    extraHeadTags: r.extra_head_tags,
  };
}

export async function getAllPages(): Promise<PageRow[]> {
  const [rows] = await getPool().query<RowDataPacket[]>("SELECT * FROM pages ORDER BY path");
  return rows.map(rowToPage);
}

export async function getPageSeo(path: string): Promise<PageRow | null> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM pages WHERE path = ? LIMIT 1",
    [path]
  );
  return rows[0] ? rowToPage(rows[0]) : null;
}

/** Merges global SEO defaults with a page's overrides — the shape route `head()` functions consume. */
export async function getResolvedPageMeta(path: string) {
  const [defaults, page] = await Promise.all([getSeoDefaults(), getPageSeo(path)]);
  return {
    title: page?.title ? `${page.title}${defaults.titleSuffix}` : undefined,
    description: page?.description || defaults.defaultDescription,
    ogImage: page?.ogImage || defaults.defaultOgImage,
    canonicalUrl: page?.canonicalUrl || undefined,
    robots: page?.robotsMeta || defaults.defaultRobots,
    schemaJson: page?.schemaJson ?? null,
    extraHeadTags: page?.extraHeadTags ?? "",
    twitterHandle: defaults.twitterHandle,
    googleSiteVerification: defaults.googleSiteVerification,
    bingSiteVerification: defaults.bingSiteVerification,
  };
}

export async function updatePage(p: Omit<PageRow, "id"> & { id: number }) {
  await getPool().query(
    `UPDATE pages SET title=?, description=?, og_image=?, canonical_url=?, robots_meta=?,
      schema_json=?, extra_head_tags=? WHERE id=?`,
    [
      p.title,
      p.description,
      p.ogImage,
      p.canonicalUrl,
      p.robotsMeta,
      p.schemaJson ? JSON.stringify(p.schemaJson) : null,
      p.extraHeadTags,
      p.id,
    ]
  );
}

// ---------- Redirects ----------

export type Redirect = {
  id: number;
  fromPath: string;
  toPath: string;
  statusCode: number;
  isActive: boolean;
};

export async function getAllRedirects(): Promise<Redirect[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM redirects ORDER BY from_path"
  );
  return rows.map((r) => ({
    id: r.id,
    fromPath: r.from_path,
    toPath: r.to_path,
    statusCode: r.status_code,
    isActive: !!r.is_active,
  }));
}

export async function getActiveRedirectFor(
  path: string
): Promise<{ toPath: string; statusCode: number } | null> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT to_path, status_code FROM redirects WHERE from_path = ? AND is_active = TRUE LIMIT 1",
    [path]
  );
  return rows[0] ? { toPath: rows[0].to_path, statusCode: rows[0].status_code } : null;
}

export async function upsertRedirect(r: Omit<Redirect, "id"> & { id?: number }) {
  if (r.id) {
    await getPool().query(
      "UPDATE redirects SET from_path=?, to_path=?, status_code=?, is_active=? WHERE id=?",
      [r.fromPath, r.toPath, r.statusCode, r.isActive, r.id]
    );
  } else {
    await getPool().query(
      "INSERT INTO redirects (from_path, to_path, status_code, is_active) VALUES (?, ?, ?, ?)",
      [r.fromPath, r.toPath, r.statusCode, r.isActive]
    );
  }
}

export async function deleteRedirect(id: number) {
  await getPool().query("DELETE FROM redirects WHERE id=?", [id]);
}

// ---------- Sitemap ----------

export type SitemapEntry = {
  id: number;
  path: string;
  changefreq: string;
  priority: number;
  isIncluded: boolean;
};

export async function getAllSitemapEntries(): Promise<SitemapEntry[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM sitemap_entries ORDER BY sort_order"
  );
  return rows.map((r) => ({
    id: r.id,
    path: r.path,
    changefreq: r.changefreq,
    priority: Number(r.priority),
    isIncluded: !!r.is_included,
  }));
}

export async function getSitemapEntries(): Promise<
  Pick<SitemapEntry, "path" | "changefreq" | "priority">[]
> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT path, changefreq, priority FROM sitemap_entries WHERE is_included = TRUE ORDER BY sort_order"
  );
  return rows.map((r) => ({
    path: r.path,
    changefreq: r.changefreq,
    priority: Number(r.priority),
  }));
}

export async function upsertSitemapEntry(e: Omit<SitemapEntry, "id"> & { id?: number }) {
  if (e.id) {
    await getPool().query(
      "UPDATE sitemap_entries SET path=?, changefreq=?, priority=?, is_included=? WHERE id=?",
      [e.path, e.changefreq, e.priority, e.isIncluded, e.id]
    );
  } else {
    await getPool().query(
      "INSERT INTO sitemap_entries (path, changefreq, priority, is_included) VALUES (?, ?, ?, ?)",
      [e.path, e.changefreq, e.priority, e.isIncluded]
    );
  }
}

export async function deleteSitemapEntry(id: number) {
  await getPool().query("DELETE FROM sitemap_entries WHERE id=?", [id]);
}

// ---------- Robots.txt ----------

export async function getRobotsTxt(): Promise<string> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT content FROM robots_txt WHERE id = 1"
  );
  return rows[0]?.content ?? "User-agent: *\nAllow: /\n";
}

export async function updateRobotsTxt(content: string) {
  await getPool().query("UPDATE robots_txt SET content=? WHERE id=1", [content]);
}

// ---------- Head tags (global) ----------

export type HeadTag = {
  id: number;
  name: string;
  tagHtml: string;
  location: "head_start" | "head_end";
  isActive: boolean;
};

export async function getAllHeadTags(): Promise<HeadTag[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM head_tags ORDER BY sort_order"
  );
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    tagHtml: r.tag_html,
    location: r.location,
    isActive: !!r.is_active,
  }));
}

export async function getActiveHeadTags(location: "head_start" | "head_end"): Promise<string[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT tag_html FROM head_tags WHERE location = ? AND is_active = TRUE ORDER BY sort_order",
    [location]
  );
  return rows.map((r) => r.tag_html);
}

export async function upsertHeadTag(t: Omit<HeadTag, "id"> & { id?: number }) {
  if (t.id) {
    await getPool().query(
      "UPDATE head_tags SET name=?, tag_html=?, location=?, is_active=? WHERE id=?",
      [t.name, t.tagHtml, t.location, t.isActive, t.id]
    );
  } else {
    await getPool().query(
      "INSERT INTO head_tags (name, tag_html, location, is_active) VALUES (?, ?, ?, ?)",
      [t.name, t.tagHtml, t.location, t.isActive]
    );
  }
}

export async function deleteHeadTag(id: number) {
  await getPool().query("DELETE FROM head_tags WHERE id=?", [id]);
}

// ---------- Testimonials ----------

export type Testimonial = {
  id: number;
  name: string;
  role: string | null;
  quote: string;
  profileUrl: string | null;
  rating: number | null;
  isPublished: boolean;
  sortOrder: number;
};

function rowToTestimonial(r: RowDataPacket): Testimonial {
  return {
    id: r.id,
    name: r.name,
    role: r.role,
    quote: r.quote,
    profileUrl: r.profile_url,
    rating: r.rating,
    isPublished: !!r.is_published,
    sortOrder: r.sort_order,
  };
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM testimonials ORDER BY sort_order"
  );
  return rows.map(rowToTestimonial);
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM testimonials WHERE is_published = TRUE ORDER BY sort_order"
  );
  return rows.map(rowToTestimonial);
}

export async function upsertTestimonial(t: Omit<Testimonial, "id"> & { id?: number }) {
  if (t.id) {
    await getPool().query(
      `UPDATE testimonials SET name=?, role=?, quote=?, profile_url=?, rating=?,
        is_published=?, sort_order=? WHERE id=?`,
      [t.name, t.role, t.quote, t.profileUrl, t.rating, t.isPublished, t.sortOrder, t.id]
    );
  } else {
    await getPool().query(
      `INSERT INTO testimonials (name, role, quote, profile_url, rating, is_published, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [t.name, t.role, t.quote, t.profileUrl, t.rating, t.isPublished, t.sortOrder]
    );
  }
}

export async function deleteTestimonial(id: number) {
  await getPool().query("DELETE FROM testimonials WHERE id=?", [id]);
}

// ---------- Leads (enquiry form submissions) ----------

export type Lead = {
  id: number;
  name: string;
  phone: string;
  business: string;
  city: string;
  requirement: string;
  message: string | null;
  status: "new" | "contacted";
  createdAt: string;
};

function rowToLead(r: RowDataPacket): Lead {
  return {
    id: r.id,
    name: r.name,
    phone: r.phone,
    business: r.business,
    city: r.city,
    requirement: r.requirement,
    message: r.message,
    status: r.status,
    createdAt: r.created_at,
  };
}

export async function createLead(l: {
  name: string;
  phone: string;
  business: string;
  city: string;
  requirement: string;
  message: string | null;
}): Promise<number> {
  const [result] = await getPool().query<import("mysql2").ResultSetHeader>(
    `INSERT INTO leads (name, phone, business, city, requirement, message)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [l.name, l.phone, l.business, l.city, l.requirement, l.message]
  );
  return result.insertId;
}

export async function getAllLeads(): Promise<Lead[]> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT * FROM leads ORDER BY created_at DESC"
  );
  return rows.map(rowToLead);
}

export async function updateLeadStatus(id: number, status: "new" | "contacted") {
  await getPool().query("UPDATE leads SET status=? WHERE id=?", [status, id]);
}

export async function deleteLead(id: number) {
  await getPool().query("DELETE FROM leads WHERE id=?", [id]);
}

// ---------- Admin users (auth) ----------

// ---------- Dashboard ----------

export async function getDashboardCounts() {
  const [[testimonials], [redirects], [sitemapEntries], [headTags], [newLeads]] =
    await Promise.all([
      getPool().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM testimonials"),
      getPool().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM redirects"),
      getPool().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM sitemap_entries"),
      getPool().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM head_tags"),
      getPool().query<RowDataPacket[]>("SELECT COUNT(*) AS n FROM leads WHERE status='new'"),
    ]);
  return {
    testimonials: testimonials[0].n as number,
    redirects: redirects[0].n as number,
    sitemapEntries: sitemapEntries[0].n as number,
    headTags: headTags[0].n as number,
    newLeads: newLeads[0].n as number,
  };
}

export async function getAdminUserByEmail(
  email: string
): Promise<{ id: number; email: string; passwordHash: string } | null> {
  const [rows] = await getPool().query<RowDataPacket[]>(
    "SELECT id, email, password_hash FROM admin_users WHERE email = ? LIMIT 1",
    [email]
  );
  return rows[0]
    ? { id: rows[0].id, email: rows[0].email, passwordHash: rows[0].password_hash }
    : null;
}
