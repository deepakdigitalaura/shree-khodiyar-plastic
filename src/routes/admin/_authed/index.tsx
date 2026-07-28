import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Settings,
  PanelsTopLeft,
  Search,
  FileText,
  ArrowRightLeft,
  MapIcon,
  Bot,
  Code2,
  MessageSquareQuote,
  Inbox,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/admin/PageHeader";
import { adminGetDashboardCounts, adminGetEmailConfig } from "@/lib/admin/actions";

type Section = { to: string; label: string; desc: string; icon: LucideIcon; count?: number };
type Group = { label: string; items: Section[] };

export const Route = createFileRoute("/admin/_authed/")({
  loader: async () => {
    const [counts, emailConfig] = await Promise.all([
      adminGetDashboardCounts(),
      adminGetEmailConfig(),
    ]);
    return { counts, emailConfig };
  },
  component: Dashboard,
});

function Dashboard() {
  const { counts, emailConfig } = Route.useLoaderData();

  const groups: Group[] = [
    {
      label: "Leads",
      items: [
        { to: "/admin/leads", label: "Inquiries", desc: "Enquiries from the website form", icon: Inbox, count: counts.newLeads },
      ],
    },
    {
      label: "Business",
      items: [
        { to: "/admin/settings", label: "Site Settings", desc: "Business name, phone numbers, address", icon: Settings },
        { to: "/admin/header-footer", label: "Header & Footer", desc: "Nav links, footer content", icon: PanelsTopLeft },
      ],
    },
    {
      label: "SEO & Discovery",
      items: [
        { to: "/admin/seo", label: "SEO Defaults", desc: "Site-wide meta/SEO fallbacks", icon: Search },
        { to: "/admin/pages", label: "Pages", desc: "Per-page SEO, schema, head tags", icon: FileText },
        { to: "/admin/redirects", label: "Redirects", desc: "301/302 URL redirects", icon: ArrowRightLeft, count: counts.redirects },
        { to: "/admin/sitemap", label: "Sitemap", desc: "sitemap.xml entries", icon: MapIcon, count: counts.sitemapEntries },
        { to: "/admin/robots", label: "Robots.txt", desc: "Crawler rules", icon: Bot },
        { to: "/admin/head-tags", label: "Head Tags", desc: "Sitewide script/meta snippets", icon: Code2, count: counts.headTags },
      ],
    },
    {
      label: "Content",
      items: [
        { to: "/admin/testimonials", label: "Testimonials", desc: "Customer reviews", icon: MessageSquareQuote, count: counts.testimonials },
      ],
    },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Manage site content and SEO." />
      <Card className="mb-6">
        <CardContent className="p-5 text-sm">
          <div className="font-medium">Lead notification email</div>
          {emailConfig.smtpConfigured && emailConfig.leadNotifyEmail ? (
            <p className="mt-1 text-muted-foreground">
              New enquiries are emailed to <span className="font-mono">{emailConfig.leadNotifyEmail}</span>,
              sent from <span className="font-mono">{emailConfig.smtpUser}</span>.
            </p>
          ) : (
            <p className="mt-1 text-destructive">
              Not fully configured — enquiries are being saved but no notification email is sent.
              {!emailConfig.smtpConfigured && " Missing SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASSWORD."}
              {emailConfig.smtpConfigured && !emailConfig.leadNotifyEmail && " Missing LEAD_NOTIFY_EMAIL."}
            </p>
          )}
        </CardContent>
      </Card>
      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.label}>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {group.label}
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((s) => (
                <Link key={s.to} to={s.to}>
                  <Card className="glass-hover h-full transition-shadow hover:shadow-md">
                    <CardHeader className="flex-row items-start justify-between space-y-0 p-5 pb-2">
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                        <s.icon className="h-4.5 w-4.5" />
                      </div>
                      {s.count !== undefined && <Badge variant="secondary">{s.count}</Badge>}
                    </CardHeader>
                    <CardContent className="p-5 pt-0">
                      <CardTitle className="text-base">{s.label}</CardTitle>
                      <CardDescription className="mt-1">{s.desc}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
