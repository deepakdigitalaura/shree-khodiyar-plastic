import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRightLeft } from "lucide-react";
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
import { StatusBadge } from "@/components/admin/StatusBadge";
import { adminGetAllRedirects, adminUpsertRedirect, adminDeleteRedirect } from "@/lib/admin/actions";
import type { Redirect } from "@/lib/db/queries";

const schema = z.object({
  fromPath: z.string().min(1).startsWith("/"),
  toPath: z.string().min(1),
  statusCode: z.coerce.number().refine((v) => v === 301 || v === 302),
  isActive: z.boolean(),
});

export const Route = createFileRoute("/admin/_authed/redirects")({
  loader: () => adminGetAllRedirects(),
  component: RedirectsPage,
});

function RedirectsPage() {
  const redirects = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<Redirect | null | undefined>(undefined);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { fromPath: "", toPath: "", statusCode: 301, isActive: true },
  });

  function openDialog(r: Redirect | null) {
    form.reset(r ?? { fromPath: "", toPath: "", statusCode: 301, isActive: true });
    setEditing(r);
  }

  async function onSubmit(values: z.infer<typeof schema>) {
    await adminUpsertRedirect({ data: { ...values, id: editing?.id } });
    toast.success("Redirect saved");
    setEditing(undefined);
    router.invalidate();
  }

  async function handleDelete(r: Redirect) {
    await adminDeleteRedirect({ data: { id: r.id } });
    toast.success("Redirect deleted");
    router.invalidate();
  }

  async function handleToggleActive(r: Redirect, isActive: boolean) {
    await adminUpsertRedirect({ data: { ...r, isActive } });
    toast.success(isActive ? "Redirect activated" : "Redirect paused");
    router.invalidate();
  }

  return (
    <div>
      <PageHeader
        title="Redirects"
        description="Send visitors from an old URL to a new one with a 301 or 302."
        action={<Button onClick={() => openDialog(null)}>Add redirect</Button>}
      />
      <div className="max-w-6xl">
        <CrudTable
          items={redirects}
          getId={(r) => r.id}
          onEdit={openDialog}
          onDelete={handleDelete}
          getDeleteConfirm={(r) => ({
            title: "Delete this redirect?",
            description: `Visitors to "${r.fromPath}" will stop being redirected to "${r.toPath}".`,
          })}
          toggle={{ header: "Active", getValue: (r) => r.isActive, onToggle: handleToggleActive }}
          emptyState={{
            icon: ArrowRightLeft,
            title: "No redirects yet",
            description: "Add one to send visitors from an old URL to a new one.",
            actionLabel: "Add redirect",
            onAction: () => openDialog(null),
          }}
          columns={[
            { header: "From", cell: (r) => r.fromPath },
            { header: "To", cell: (r) => r.toPath },
            { header: "Status", cell: (r) => <StatusBadge on={r.statusCode === 301} onLabel="301" offLabel="302" /> },
          ]}
        />
      </div>

      <Dialog open={editing !== undefined} onOpenChange={(o) => !o && setEditing(undefined)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit redirect" : "Add redirect"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="fromPath"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>From path (e.g. /old-page)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="toPath"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>To path (e.g. /new-page or full URL)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="statusCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status code (301 permanent, 302 temporary)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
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
