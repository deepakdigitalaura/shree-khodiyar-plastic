import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { PageHeader } from "@/components/admin/PageHeader";
import { adminGetRobotsTxt, adminUpdateRobotsTxt } from "@/lib/admin/actions";

export const Route = createFileRoute("/admin/_authed/robots")({
  loader: () => adminGetRobotsTxt(),
  component: RobotsPage,
});

function RobotsPage() {
  const content = Route.useLoaderData();
  const router = useRouter();
  const form = useForm<{ content: string }>({ defaultValues: { content } });
  const liveContent = form.watch("content");

  async function onSubmit(values: { content: string }) {
    await adminUpdateRobotsTxt({ data: values });
    toast.success("robots.txt saved");
    router.invalidate();
  }

  return (
    <div>
      <PageHeader title="Robots.txt" description="Raw crawler rules served at /robots.txt." />
      <a
        href="/robots.txt"
        target="_blank"
        rel="noopener"
        className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ExternalLink className="h-3 w-3" /> Live at /robots.txt
      </a>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Raw content</FormLabel>
                  <FormControl>
                    <Textarea rows={14} className="font-mono text-xs" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={form.formState.isSubmitting}>
              Save
            </Button>
          </div>
          <div className="glass p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Live preview
            </p>
            <pre className="max-h-[360px] overflow-auto rounded-md bg-muted/50 p-3 text-[11px] leading-relaxed text-muted-foreground">
              {liveContent}
            </pre>
          </div>
        </form>
      </Form>
    </div>
  );
}
