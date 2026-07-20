import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { Building2, Phone, MapPin, Truck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  adminGetSiteSettings,
  adminUpdateSiteSettings,
  adminGetSiteContacts,
  adminUpsertSiteContact,
  adminDeleteSiteContact,
} from "@/lib/admin/actions";
import type { SiteContact } from "@/lib/db/queries";

const settingsSchema = z.object({
  name: z.string().min(1),
  phoneDisplay: z.string().min(1),
  phoneTel: z.string().min(1),
  whatsappNumber: z.string().min(1),
  address: z.object({
    line1: z.string().min(1),
    line2: z.string().min(1),
    city: z.string().min(1),
    region: z.string().min(1),
    country: z.string().min(1),
  }),
  shippingScope: z.string().min(1),
});

const contactSchema = z.object({
  name: z.string().min(1),
  phoneDisplay: z.string().min(1),
  phoneTel: z.string().min(1),
});

export const Route = createFileRoute("/admin/_authed/settings")({
  loader: async () => ({
    settings: await adminGetSiteSettings(),
    contacts: await adminGetSiteContacts(),
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { settings, contacts } = Route.useLoaderData();
  const router = useRouter();
  const [editingContact, setEditingContact] = useState<SiteContact | null | undefined>(undefined);

  const form = useForm<z.infer<typeof settingsSchema>>({
    resolver: zodResolver(settingsSchema),
    defaultValues: settings,
  });

  async function onSubmit(values: z.infer<typeof settingsSchema>) {
    await adminUpdateSiteSettings({ data: values });
    toast.success("Site settings saved");
    router.invalidate();
  }

  const contactForm = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phoneDisplay: "", phoneTel: "" },
  });

  function openContactDialog(contact: SiteContact | null) {
    contactForm.reset(contact ?? { name: "", phoneDisplay: "", phoneTel: "" });
    setEditingContact(contact);
  }

  async function onSubmitContact(values: z.infer<typeof contactSchema>) {
    await adminUpsertSiteContact({ data: { ...values, id: editingContact?.id } });
    toast.success("Contact saved");
    setEditingContact(undefined);
    router.invalidate();
  }

  async function handleDeleteContact(contact: SiteContact) {
    await adminDeleteSiteContact({ data: { id: contact.id } });
    toast.success("Contact deleted");
    router.invalidate();
  }

  return (
    <div className="max-w-4xl">
      <PageHeader title="Site Settings" description="Business name, phone numbers, and address shown across the site." />

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <Building2 className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Business Identity</CardTitle>
                <CardDescription>How your business is named across the site.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Contact Numbers</CardTitle>
                <CardDescription>The main office number shown in the header and footer.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="phoneDisplay"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Office phone (display)</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneTel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Office phone (tel: link)</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormDescription>Digits only with country code, e.g. +919879832254</FormDescription>
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="whatsappNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>WhatsApp number</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormDescription>Digits only, with country code — e.g. 919879832254</FormDescription>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Address</CardTitle>
                <CardDescription>Shown in the footer and used for local business SEO.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="address.line1"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address line 1</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address.line2"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address line 2</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="address.city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address.region"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Region</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address.country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex-row items-center gap-3 space-y-0">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <Truck className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Shipping</CardTitle>
                <CardDescription>Short line describing delivery coverage.</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="shippingScope"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Shipping scope</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Button type="submit" disabled={form.formState.isSubmitting}>
            Save settings
          </Button>
        </form>
      </Form>

      <div className="mt-10">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                <Users className="h-4.5 w-4.5" />
              </div>
              <div>
                <CardTitle className="text-base">Named Contacts</CardTitle>
                <CardDescription>Extra phone numbers shown in the footer.</CardDescription>
              </div>
            </div>
            <Button size="sm" onClick={() => openContactDialog(null)}>
              Add contact
            </Button>
          </CardHeader>
          <CardContent>
            <CrudTable
              items={contacts}
              getId={(c) => c.id}
              onEdit={openContactDialog}
              onDelete={handleDeleteContact}
              getDeleteConfirm={(c) => ({
                title: "Delete this contact?",
                description: `"${c.name}" will no longer appear in the footer.`,
              })}
              emptyState={{
                icon: Users,
                title: "No extra contacts yet",
                description: "Add a named contact to show alongside the office number.",
                actionLabel: "Add contact",
                onAction: () => openContactDialog(null),
              }}
              columns={[
                { header: "Name", cell: (c) => c.name },
                { header: "Phone", cell: (c) => c.phoneDisplay },
              ]}
            />
          </CardContent>
        </Card>
      </div>

      <Dialog open={editingContact !== undefined} onOpenChange={(o) => !o && setEditingContact(undefined)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingContact ? "Edit contact" : "Add contact"}</DialogTitle>
          </DialogHeader>
          <Form {...contactForm}>
            <form onSubmit={contactForm.handleSubmit(onSubmitContact)} className="space-y-4">
              <FormField
                control={contactForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={contactForm.control}
                name="phoneDisplay"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone (display)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={contactForm.control}
                name="phoneTel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone (tel: link)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={contactForm.formState.isSubmitting}>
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
