import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { RobotsBadge } from "@/components/admin/StatusBadge";
import { adminGetAllPages, adminUpdatePage } from "@/lib/admin/actions";
import type { PageRow } from "@/lib/db/queries";

const formSchema = z.object({
  title: z.string(),
  description: z.string(),
  ogImage: z.string(),
  canonicalUrl: z.string(),
  robotsMeta: z.string(),
  schemaJson: z.string(),
  extraHeadTags: z.string(),
});

export const Route = createFileRoute("/admin/_authed/pages")({
  loader: () => adminGetAllPages(),
  component: PagesPage,
});

function PagesPage() {
  const pages = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<PageRow | null | undefined>(undefined);
  const [jsonError, setJsonError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      title: "",
      description: "",
      ogImage: "",
      canonicalUrl: "",
      robotsMeta: "",
      schemaJson: "",
      extraHeadTags: "",
    },
  });

  function openDialog(page: PageRow) {
    setJsonError(null);
    form.reset({
      title: page.title ?? "",
      description: page.description ?? "",
      ogImage: page.ogImage ?? "",
      canonicalUrl: page.canonicalUrl ?? "",
      robotsMeta: page.robotsMeta ?? "",
      schemaJson: page.schemaJson ? JSON.stringify(page.schemaJson, null, 2) : "",
      extraHeadTags: page.extraHeadTags ?? "",
    });
    setEditing(page);
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!editing) return;
    let schemaJson: unknown = null;
    if (values.schemaJson.trim()) {
      try {
        schemaJson = JSON.parse(values.schemaJson);
      } catch {
        setJsonError("Schema JSON is not valid JSON");
        return;
      }
    }
    setJsonError(null);
    await adminUpdatePage({
      data: {
        id: editing.id,
        path: editing.path,
        title: values.title || null,
        description: values.description || null,
        ogImage: values.ogImage || null,
        canonicalUrl: values.canonicalUrl || null,
        robotsMeta: values.robotsMeta || null,
        schemaJson,
        extraHeadTags: values.extraHeadTags || null,
      },
    });
    toast.success("Page SEO saved");
    setEditing(undefined);
    router.invalidate();
  }

  return (
    <div>
      <PageHeader
        title="Pages"
        description="Per-page SEO, schema, and head-tag overrides. Blank fields fall back to SEO Defaults."
      />
      <div className="max-w-6xl">
        <CrudTable
          items={pages}
          getId={(p) => p.id}
          onEdit={openDialog}
          columns={[
            { header: "Path", cell: (p) => p.path },
            { header: "Title", cell: (p) => p.title ?? "—" },
            { header: "Robots", cell: (p) => <RobotsBadge robots={p.robotsMeta} /> },
          ]}
        />
      </div>

      <Dialog open={editing !== undefined} onOpenChange={(o) => !o && setEditing(undefined)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit {editing?.path}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="ogImage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>OG image URL</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="canonicalUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Canonical URL</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="robotsMeta"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Robots meta (e.g. "index, follow" or "noindex")</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="schemaJson"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Schema.org JSON-LD (raw JSON, optional)</FormLabel>
                    <FormControl>
                      <Textarea rows={6} className="font-mono text-xs" {...field} />
                    </FormControl>
                    {jsonError && <p className="text-sm text-destructive">{jsonError}</p>}
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="extraHeadTags"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Extra head tags (raw HTML, optional)</FormLabel>
                    <FormControl>
                      <Textarea rows={4} className="font-mono text-xs" {...field} />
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
