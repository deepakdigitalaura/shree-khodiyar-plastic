import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { MessageSquareQuote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  adminGetAllTestimonials,
  adminUpsertTestimonial,
  adminDeleteTestimonial,
} from "@/lib/admin/actions";
import type { Testimonial } from "@/lib/db/queries";

const schema = z.object({
  name: z.string().min(1),
  role: z.string(),
  quote: z.string().min(1),
  profileUrl: z.string(),
  rating: z.coerce.number().min(0).max(5).nullable(),
  isPublished: z.boolean(),
  sortOrder: z.coerce.number().int(),
});

export const Route = createFileRoute("/admin/_authed/testimonials")({
  loader: () => adminGetAllTestimonials(),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const testimonials = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<Testimonial | null | undefined>(undefined);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      role: "Verified Google Review",
      quote: "",
      profileUrl: "",
      rating: null,
      isPublished: true,
      sortOrder: 0,
    },
  });

  function openDialog(t: Testimonial | null) {
    form.reset(
      t ?? {
        name: "",
        role: "Verified Google Review",
        quote: "",
        profileUrl: "",
        rating: null,
        isPublished: true,
        sortOrder: testimonials.length + 1,
      }
    );
    setEditing(t);
  }

  async function onSubmit(values: z.infer<typeof schema>) {
    await adminUpsertTestimonial({ data: { ...values, id: editing?.id } });
    toast.success("Testimonial saved");
    setEditing(undefined);
    router.invalidate();
  }

  async function handleDelete(t: Testimonial) {
    await adminDeleteTestimonial({ data: { id: t.id } });
    toast.success("Testimonial deleted");
    router.invalidate();
  }

  async function handleTogglePublished(t: Testimonial, isPublished: boolean) {
    await adminUpsertTestimonial({ data: { ...t, isPublished } });
    toast.success(isPublished ? "Testimonial published" : "Testimonial unpublished");
    router.invalidate();
  }

  return (
    <div>
      <PageHeader
        title="Testimonials"
        description="Customer reviews shown in the site's Social Proof section."
        action={<Button onClick={() => openDialog(null)}>Add testimonial</Button>}
      />
      <div className="max-w-6xl">
        <CrudTable
          items={testimonials}
          getId={(t) => t.id}
          onEdit={openDialog}
          onDelete={handleDelete}
          getDeleteConfirm={(t) => ({
            title: "Delete this testimonial?",
            description: `The review from "${t.name}" will be permanently removed.`,
          })}
          toggle={{
            header: "Published",
            getValue: (t) => t.isPublished,
            onToggle: handleTogglePublished,
          }}
          emptyState={{
            icon: MessageSquareQuote,
            title: "No testimonials yet",
            description: "Add a customer review to build trust on the homepage.",
            actionLabel: "Add testimonial",
            onAction: () => openDialog(null),
          }}
          columns={[
            { header: "Name", cell: (t) => t.name },
            { header: "Quote", cell: (t) => <span className="line-clamp-1">{t.quote}</span> },
          ]}
        />
      </div>

      <Dialog open={editing !== undefined} onOpenChange={(o) => !o && setEditing(undefined)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit testimonial" : "Add testimonial"}</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="max-h-[70vh] space-y-4 overflow-y-auto pr-1">
              <FormField
                control={form.control}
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
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role / badge text</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quote"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quote</FormLabel>
                    <FormControl>
                      <Textarea rows={4} {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="profileUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Profile URL (optional)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Rating (0-5, optional)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          max="5"
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.value === "" ? null : Number(e.target.value))
                          }
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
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
              </div>
              <FormField
                control={form.control}
                name="isPublished"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between">
                    <FormLabel>Published (visible on the site)</FormLabel>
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
