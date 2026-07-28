import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { getSitemapEntries } from "@/lib/db/queries";

// The canonical production domain. Overridable via SITE_URL so the sitemap can't silently
// keep advertising a stale host again (it was pinned to khodiyar-plastic.vercel.app long
// after the live site moved to Hostinger, which made every <loc> point off-domain).
const getBaseUrl = () =>
  (process.env.SITE_URL || "https://shreekhodiyarplastics.in").replace(/\/+$/, "");

const escapeXml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// A sitemap must list crawlable pages, never itself or robots.txt. Backstop for a bad path
// typed into /admin/sitemap — which is exactly how "/sitemap.xml" ended up as the only entry.
const EXCLUDED_PATHS = new Set(["/sitemap.xml", "/robots.txt"]);

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const baseUrl = getBaseUrl();
        const entries = await getSitemapEntries();
        const urls = entries
          .map((e) => ({ ...e, path: e.path.startsWith("/") ? e.path : `/${e.path}` }))
          .filter((e) => !EXCLUDED_PATHS.has(e.path.toLowerCase()))
          .map(
            (e) =>
              `  <url>\n    <loc>${escapeXml(baseUrl + e.path)}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
          );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
