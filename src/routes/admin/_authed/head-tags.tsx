import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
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
  adminGetAllHeadTags,
  adminUpsertHeadTag,
  adminDeleteHeadTag,
  adminGetSeoDefaults,
  adminUpdateSeoDefaults,
} from "@/lib/admin/actions";
import type { HeadTag, SeoDefaults } from "@/lib/db/queries";

const schema = z.object({
  name: z.string().min(1),
  tagHtml: z.string().min(1),
  location: z.enum(["head_start", "head_end"]),
  isActive: z.boolean(),
});

const seoDefaultsSchema = z.object({
  titleSuffix: z.string(),
  defaultDescription: z.string(),
  defaultOgImage: z.string(),
  twitterHandle: z.string(),
  defaultRobots: z.string().min(1),
  googleSiteVerification: z.string(),
  bingSiteVerification: z.string(),
  headCode: z.string(),
  bodyCode: z.string(),
});

export const Route = createFileRoute("/admin/_authed/head-tags")({
  loader: async () => {
    const [tags, seoDefaults] = await Promise.all([adminGetAllHeadTags(), adminGetSeoDefaults()]);
    return { tags, seoDefaults };
  },
  component: HeadTagsPage,
});

function QuickSnippetsCard({ seoDefaults }: { seoDefaults: SeoDefaults }) {
  const router = useRouter();
  const form = useForm<z.infer<typeof seoDefaultsSchema>>({
    resolver: zodResolver(seoDefaultsSchema),
    defaultValues: seoDefaults,
  });

  async function onSubmit(values: z.infer<typeof seoDefaultsSchema>) {
    await adminUpdateSeoDefaults({ data: values });
    toast.success("Quick snippets saved");
    router.invalidate();
  }

  return (
    <Card className="mb-6">
      <CardHeader className="flex-row items-center gap-3 space-y-0">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
          <Code2 className="h-4.5 w-4.5" />
        </div>
        <div>
          <CardTitle className="text-base">Quick Snippets</CardTitle>
          <CardDescription>
            Paste raw HTML from analytics/tag-manager providers (e.g. Google Tag Manager, gtag.js)
            — no need to split it up. Recognized tags (&lt;script&gt;, &lt;meta&gt;, &lt;link&gt;)
            in the head box render as real elements; everything else is ignored.
          </CardDescription>
        </div>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="headCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Head code</FormLabel>
                  <FormControl>
                    <Textarea rows={8} className="font-mono text-xs" {...field} />
                  </FormControl>
                  <FormDescription>
                    Injected as high in &lt;head&gt; as possible — ideal for analytics and
                    tag-manager install snippets.
                  </FormDescription>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bodyCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Body code</FormLabel>
                  <FormControl>
                    <Textarea rows={5} className="font-mono text-xs" {...field} />
                  </FormControl>
                  <FormDescription>
                    Injected right after the opening &lt;body&gt; tag, verbatim — ideal for
                    noscript tracking fallbacks (e.g. GTM's noscript/iframe snippet).
                  </FormDescription>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={form.formState.isSubmitting}>
              Save
            </Button>
          </CardContent>
        </form>
      </Form>
    </Card>
  );
}

function HeadTagsPage() {
  const { tags, seoDefaults } = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<HeadTag | null | undefined>(undefined);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", tagHtml: "", location: "head_end", isActive: true },
  });

  function openDialog(t: HeadTag | null) {
    form.reset(t ?? { name: "", tagHtml: "", location: "head_end", isActive: true });
    setEditing(t);
  }

  async function onSubmit(values: z.infer<typeof schema>) {
    await adminUpsertHeadTag({ data: { ...values, id: editing?.id } });
    toast.success("Head tag saved");
    setEditing(undefined);
    router.invalidate();
  }

  async function handleDelete(t: HeadTag) {
    await adminDeleteHeadTag({ data: { id: t.id } });
    toast.success("Head tag deleted");
    router.invalidate();
  }

  async function handleToggleActive(t: HeadTag, isActive: boolean) {
    await adminUpsertHeadTag({ data: { ...t, isActive } });
    toast.success(isActive ? "Head tag enabled" : "Head tag disabled");
    router.invalidate();
  }

  return (
    <div>
      <PageHeader
        title="Head Tags"
        description="Sitewide raw snippets (GTM, verification tags, custom scripts) injected on every page."
        action={<Button onClick={() => openDialog(null)}>Add tag</Button>}
      />
      <div className="max-w-6xl">
        <QuickSnippetsCard seoDefaults={seoDefaults} />
        <CrudTable
          items={tags}
          getId={(t) => t.id}
          onEdit={openDialog}
          onDelete={handleDelete}
          getDeleteConfirm={(t) => ({
            title: "Delete this head tag?",
            description: `"${t.name}" will stop being injected into every page.`,
          })}
          toggle={{ header: "Active", getValue: (t) => t.isActive, onToggle: handleToggleActive }}
          emptyState={{
            icon: Code2,
            title: "No head tags yet",
            description: "Add a sitewide script or verification snippet.",
            actionLabel: "Add tag",
            onAction: () => openDialog(null),
          }}
          columns={[
            { header: "Name", cell: (t) => t.name },
            {
              header: "Location",
              cell: (t) => (
                <Badge variant="secondary" className="font-normal">
                  {t.location === "head_start" ? "Start of <head>" : "End of <head>"}
                </Badge>
              ),
            },
          ]}
        />
      </div>

      <Dialog open={editing !== undefined} onOpenChange={(o) => !o && setEditing(undefined)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit head tag" : "Add head tag"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name (internal label)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tagHtml"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      JavaScript code (rendered inside a &lt;script&gt; tag — don't include the
                      script tags themselves)
                    </FormLabel>
                    <FormControl>
                      <Textarea rows={5} className="font-mono text-xs" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="head_start">Start of &lt;head&gt;</SelectItem>
                        <SelectItem value="head_end">End of &lt;head&gt;</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between">
                    <FormLabel>Active</FormLabel>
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
