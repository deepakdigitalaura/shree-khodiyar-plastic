import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, PanelsTopLeft, Truck as TruckIcon, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  adminGetNavLinks,
  adminUpsertNavLink,
  adminDeleteNavLink,
  adminGetFooterShippingLines,
  adminSetFooterShippingLines,
  adminGetHeaderFooterSettings,
  adminUpdateHeaderFooterSettings,
} from "@/lib/admin/actions";
import type { NavLink } from "@/lib/db/queries";

const navLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  sortOrder: z.coerce.number().int(),
});

export const Route = createFileRoute("/admin/_authed/header-footer")({
  loader: async () => ({
    navLinks: await adminGetNavLinks(),
    shippingLines: await adminGetFooterShippingLines(),
    headerFooterSettings: await adminGetHeaderFooterSettings(),
  }),
  component: HeaderFooterPage,
});

function HeaderFooterPage() {
  const { navLinks, shippingLines, headerFooterSettings } = Route.useLoaderData();
  const router = useRouter();
  const [editingLink, setEditingLink] = useState<NavLink | null | undefined>(undefined);

  const navForm = useForm<z.infer<typeof navLinkSchema>>({
    resolver: zodResolver(navLinkSchema),
    defaultValues: { label: "", href: "", sortOrder: 0 },
  });

  function openNavDialog(link: NavLink | null) {
    navForm.reset(link ?? { label: "", href: "", sortOrder: navLinks.length + 1 });
    setEditingLink(link);
  }

  async function onSubmitNavLink(values: z.infer<typeof navLinkSchema>) {
    await adminUpsertNavLink({ data: { ...values, id: editingLink?.id } });
    toast.success("Nav link saved");
    setEditingLink(undefined);
    router.invalidate();
  }

  async function handleDeleteNavLink(link: NavLink) {
    await adminDeleteNavLink({ data: { id: link.id } });
    toast.success("Nav link deleted");
    router.invalidate();
  }

  const shippingForm = useForm<{ lines: { value: string }[] }>({
    defaultValues: { lines: shippingLines.map((v) => ({ value: v })) },
  });
  const shippingArray = useFieldArray({ control: shippingForm.control, name: "lines" });

  async function onSubmitShipping(values: { lines: { value: string }[] }) {
    await adminSetFooterShippingLines({
      data: { lines: values.lines.map((l) => l.value).filter(Boolean) },
    });
    toast.success("Shipping lines saved");
    router.invalidate();
  }

  const taglineForm = useForm<{ footerTagline: string }>({
    defaultValues: { footerTagline: headerFooterSettings.footerTagline },
  });

  async function onSubmitTagline(values: { footerTagline: string }) {
    await adminUpdateHeaderFooterSettings({ data: values });
    toast.success("Footer tagline saved");
    router.invalidate();
  }

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader
        title="Header & Footer"
        description="Nav links, footer shipping lines, and the footer tagline."
      />

      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
              <PanelsTopLeft className="h-4.5 w-4.5" />
            </div>
            <div>
              <CardTitle className="text-base">Navigation Links</CardTitle>
              <CardDescription>Shared between the header nav and the footer "Explore" column.</CardDescription>
            </div>
          </div>
          <Button size="sm" onClick={() => openNavDialog(null)}>
            Add nav link
          </Button>
        </CardHeader>
        <CardContent>
          <CrudTable
            items={navLinks}
            getId={(l) => l.id}
            onEdit={openNavDialog}
            onDelete={handleDeleteNavLink}
            getDeleteConfirm={(l) => ({
              title: "Delete this nav link?",
              description: `"${l.label}" will be removed from the header and footer.`,
            })}
            emptyState={{
              icon: PanelsTopLeft,
              title: "No nav links yet",
              description: "Add a link to show in the header and footer.",
              actionLabel: "Add nav link",
              onAction: () => openNavDialog(null),
            }}
            columns={[
              { header: "Label", cell: (l) => l.label },
              { header: "Href", cell: (l) => l.href },
              { header: "Order", cell: (l) => l.sortOrder },
            ]}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center gap-3 space-y-0">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
            <TruckIcon className="h-4.5 w-4.5" />
          </div>
          <div>
            <CardTitle className="text-base">Footer Shipping Lines</CardTitle>
            <CardDescription>The bullet points under "Shipping" in the footer.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...shippingForm}>
            <form onSubmit={shippingForm.handleSubmit(onSubmitShipping)} className="space-y-3">
              {shippingArray.fields.map((field, i) => (
                <div key={field.id} className="flex gap-2">
                  <Input {...shippingForm.register(`lines.${i}.value` as const)} />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => shippingArray.remove(i)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => shippingArray.append({ value: "" })}
              >
                <Plus className="h-4 w-4" /> Add line
              </Button>
              <div>
                <Button type="submit" disabled={shippingForm.formState.isSubmitting}>
                  Save lines
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center gap-3 space-y-0">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
            <Type className="h-4.5 w-4.5" />
          </div>
          <div>
            <CardTitle className="text-base">Footer Tagline</CardTitle>
            <CardDescription>Short line shown under the logo in the footer.</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...taglineForm}>
            <form onSubmit={taglineForm.handleSubmit(onSubmitTagline)} className="space-y-4">
              <FormField
                control={taglineForm.control}
                name="footerTagline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tagline text</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={taglineForm.formState.isSubmitting}>
                Save tagline
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Dialog open={editingLink !== undefined} onOpenChange={(o) => !o && setEditingLink(undefined)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingLink ? "Edit nav link" : "Add nav link"}</DialogTitle>
          </DialogHeader>
          <Form {...navForm}>
            <form onSubmit={navForm.handleSubmit(onSubmitNavLink)} className="space-y-4">
              <FormField
                control={navForm.control}
                name="label"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Label</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={navForm.control}
                name="href"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Href (e.g. #products or /page)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={navForm.control}
                name="sortOrder"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sort order</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={navForm.formState.isSubmitting}>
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
