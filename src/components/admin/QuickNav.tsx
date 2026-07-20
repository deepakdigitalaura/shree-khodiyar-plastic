import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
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
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogTitle, DialogDescription } from "@/components/ui/dialog";

const SECTIONS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/settings", label: "Site Settings", icon: Settings },
  { to: "/admin/header-footer", label: "Header & Footer", icon: PanelsTopLeft },
  { to: "/admin/seo", label: "SEO Defaults", icon: Search },
  { to: "/admin/pages", label: "Pages", icon: FileText },
  { to: "/admin/redirects", label: "Redirects", icon: ArrowRightLeft },
  { to: "/admin/sitemap", label: "Sitemap", icon: MapIcon },
  { to: "/admin/robots", label: "Robots.txt", icon: Bot },
  { to: "/admin/head-tags", label: "Head Tags", icon: Code2 },
  { to: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
] as const;

export function QuickNav({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Quick jump</DialogTitle>
      <DialogDescription className="sr-only">
        Search and jump to any admin section
      </DialogDescription>
      <CommandInput placeholder="Jump to a section..." />
      <CommandList>
        <CommandEmpty>No matching section.</CommandEmpty>
        <CommandGroup heading="Sections">
          {SECTIONS.map((s) => (
            <CommandItem
              key={s.to}
              value={s.label}
              onSelect={() => {
                onOpenChange(false);
                navigate({ to: s.to });
              }}
            >
              <s.icon className="mr-2 h-4 w-4" />
              {s.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
