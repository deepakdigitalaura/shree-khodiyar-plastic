import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MapIcon, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { CrudTable } from "@/components/admin/CrudTable";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  adminGetAllSitemapEntries,
  adminUpsertSitemapEntry,
  adminDeleteSitemapEntry,
} from "@/lib/admin/actions";
import type { SitemapEntry } from "@/lib/db/queries";

const schema = z.object({
  path: z
    .string()
    .min(1)
    .startsWith("/", "Enter a site path like /about — not a full URL")
    .refine(
      (p) => !["/sitemap.xml", "/robots.txt"].includes(p.toLowerCase()),
      "That's the sitemap/robots file itself, not a page. Enter a page path like / or /wholesale."
    ),
  changefreq: z.string().min(1),
  priority: z.coerce.number().min(0).max(1),
  isIncluded: z.boolean(),
});

export const Route = createFileRoute("/admin/_authed/sitemap")({
  loader: () => adminGetAllSitemapEntries(),
  component: SitemapPage,
});

function SitemapPage() {
  const entries = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<SitemapEntry | null | undefined>(undefined);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    fetch("/sitemap.xml")
      .then((r) => r.text())
      .then(setPreview)
      .catch(() => setPreview("Couldn't load preview."));
  }, [entries]);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { path: "", changefreq: "weekly", priority: 0.5, isIncluded: true },
  });

  function openDialog(e: SitemapEntry | null) {
    form.reset(e ?? { path: "", changefreq: "weekly", priority: 0.5, isIncluded: true });
    setEditing(e);
  }

  async function onSubmit(values: z.infer<typeof schema>) {
    await adminUpsertSitemapEntry({ data: { ...values, id: editing?.id } });
    toast.success("Sitemap entry saved");
    setEditing(undefined);
    router.invalidate();
  }

  async function handleDelete(e: SitemapEntry) {
    await adminDeleteSitemapEntry({ data: { id: e.id } });
    toast.success("Sitemap entry removed");
    router.invalidate();
  }

  async function handleToggleIncluded(e: SitemapEntry, isIncluded: boolean) {
    await adminUpsertSitemapEntry({ data: { ...e, isIncluded } });
    toast.success(isIncluded ? "Added to sitemap" : "Removed from sitemap");
    router.invalidate();
  }

  return (
    <div>
      <PageHeader
        title="Sitemap"
        description="Controls which URLs appear in sitemap.xml for search engines."
        action={<Button onClick={() => openDialog(null)}>Add entry</Button>}
      />
      <a
        href="/sitemap.xml"
        target="_blank"
        rel="noopener"
        className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ExternalLink className="h-3 w-3" /> Live at /sitemap.xml
      </a>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <CrudTable
          items={entries}
          getId={(e) => e.id}
          onEdit={openDialog}
          onDelete={handleDelete}
          getDeleteConfirm={(e) => ({
            title: "Remove this sitemap entry?",
            description: `"${e.path}" will no longer be listed in sitemap.xml.`,
          })}
          toggle={{
            header: "Included",
            getValue: (e) => e.isIncluded,
            onToggle: handleToggleIncluded,
          }}
          emptyState={{
            icon: MapIcon,
            title: "No sitemap entries yet",
            description: "Add a URL so search engines know to crawl it.",
            actionLabel: "Add entry",
            onAction: () => openDialog(null),
          }}
          columns={[
            { header: "Path", cell: (e) => e.path },
            { header: "Change freq", cell: (e) => e.changefreq },
            { header: "Priority", cell: (e) => e.priority },
          ]}
        />
        <div className="glass p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Live preview
          </p>
          <pre className="max-h-[420px] overflow-auto rounded-md bg-muted/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
            {preview || "Loading…"}
          </pre>
        </div>
      </div>

      <Dialog open={editing !== undefined} onOpenChange={(o) => !o && setEditing(undefined)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit entry" : "Add entry"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="path"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Path</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="changefreq"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Change frequency</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="priority"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Priority (0.0 – 1.0)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" min="0" max="1" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="isIncluded"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between">
                    <FormLabel>Included in sitemap.xml</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  Save
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
