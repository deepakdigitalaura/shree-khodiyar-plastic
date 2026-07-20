import { useState } from "react";
import {
  createFileRoute,
  Outlet,
  redirect,
  useNavigate,
  useRouterState,
  Link,
} from "@tanstack/react-router";
import {
  LayoutDashboard,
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
  LogOut,
  Command as CommandIcon,
} from "lucide-react";
import { getAdminSession, logoutServerFn } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { QuickNav } from "@/components/admin/QuickNav";

const NAV_GROUPS = [
  { label: "Overview", items: [{ to: "/admin", label: "Dashboard", icon: LayoutDashboard }] },
  {
    label: "Leads",
    items: [{ to: "/admin/leads", label: "Inquiries", icon: Inbox }],
  },
  {
    label: "Business",
    items: [
      { to: "/admin/settings", label: "Site Settings", icon: Settings },
      { to: "/admin/header-footer", label: "Header & Footer", icon: PanelsTopLeft },
    ],
  },
  {
    label: "SEO & Discovery",
    items: [
      { to: "/admin/seo", label: "SEO Defaults", icon: Search },
      { to: "/admin/pages", label: "Pages", icon: FileText },
      { to: "/admin/redirects", label: "Redirects", icon: ArrowRightLeft },
      { to: "/admin/sitemap", label: "Sitemap", icon: MapIcon },
      { to: "/admin/robots", label: "Robots.txt", icon: Bot },
      { to: "/admin/head-tags", label: "Head Tags", icon: Code2 },
    ],
  },
  {
    label: "Content",
    items: [{ to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote }],
  },
] as const;

export const Route = createFileRoute("/admin/_authed")({
  beforeLoad: async () => {
    const session = await getAdminSession();
    if (!session) {
      throw redirect({ to: "/admin/login" });
    }
    return { session };
  },
  head: () => ({ meta: [{ name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { session } = Route.useRouteContext();
  const navigate = useNavigate();
  const currentPath = useRouterState({ select: (s) => s.location.pathname });
  const [quickNavOpen, setQuickNavOpen] = useState(false);

  async function handleLogout() {
    await logoutServerFn();
    navigate({ to: "/admin/login" });
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2.5 px-2 py-3">
            <div className="grid shrink-0 place-items-center rounded-md bg-white p-1.5">
              <img
                src="/cropped-SKP-1-1536x394-1-1-1-1024x263.png"
                alt="Shree Khodiyar Plastic"
                className="h-5 w-auto"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate font-display text-sm font-semibold">Khodiyar Admin</div>
              <div className="truncate text-[10px] text-sidebar-foreground/60">Content &amp; SEO</div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent className="[scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-sidebar-border [&::-webkit-scrollbar-track]:bg-transparent">
          {NAV_GROUPS.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.to}>
                      <SidebarMenuButton
                        asChild
                        isActive={currentPath === item.to}
                        tooltip={item.label}
                      >
                        <Link to={item.to}>
                          <item.icon />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <div className="truncate px-2 py-1 text-xs text-sidebar-foreground/70">
            {session.email}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="mx-2 mb-2 justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="h-4 w-4" /> Log out
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="h-svh overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border/60 px-4">
          <SidebarTrigger />
          <div className="flex-1" />
          <Button variant="outline" size="sm" onClick={() => setQuickNavOpen(true)}>
            <CommandIcon className="h-3.5 w-3.5" /> Quick jump
            <kbd className="ml-1 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
          </Button>
        </header>
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-8">
          <Outlet />
        </div>
      </SidebarInset>
      <QuickNav open={quickNavOpen} onOpenChange={setQuickNavOpen} />
      <Toaster />
    </SidebarProvider>
  );
}
