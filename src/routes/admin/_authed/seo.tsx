import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { FileText, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { PageHeader } from "@/components/admin/PageHeader";
import { adminGetSeoDefaults, adminUpdateSeoDefaults } from "@/lib/admin/actions";

const schema = z.object({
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

export const Route = createFileRoute("/admin/_authed/seo")({
  loader: () => adminGetSeoDefaults(),
  component: SeoDefaultsPage,
});

function SeoDefaultsPage() {
  const defaults = Route.useLoaderData();
  const router = useRouter();
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
  });

  async function onSubmit(values: z.infer<typeof schema>) {
    await adminUpdateSeoDefaults({ data: values });
    toast.success("SEO defaults saved");
    router.invalidate();
  }

  return (
    <div className="max-w-4xl">
      <PageHeader
        title="SEO Defaults"
        description="Site-wide fallbacks used when a page doesn't override them."
      />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <FileText className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Meta Basics</CardTitle>
                <CardDescription>Title, description, image, and crawl behavior.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="titleSuffix"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title suffix</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>Appended to the end of every page's title, e.g. " — Shree Khodiyar Plastic".</FormDescription>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="defaultDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Default meta description</FormLabel>
                    <FormControl>
                      <Textarea rows={3} {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="defaultOgImage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Default social share image URL</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>Shown when a page is shared on WhatsApp, Facebook, or Twitter/X.</FormDescription>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="twitterHandle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Twitter handle</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="defaultRobots"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Default robots meta</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>Usually "index, follow" — use "noindex" to hide the whole site from search engines.</FormDescription>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Search Console Verification</CardTitle>
                <CardDescription>Proves ownership of the site to Google and Bing.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="googleSiteVerification"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Google site verification code</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>From Google Search Console → Settings → Ownership verification → HTML tag.</FormDescription>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bingSiteVerification"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bing site verification code</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>From Bing Webmaster Tools → Settings → Ownership verification.</FormDescription>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Button type="submit" disabled={form.formState.isSubmitting}>
            Save
          </Button>
        </form>
      </Form>
    </div>
  );
}
