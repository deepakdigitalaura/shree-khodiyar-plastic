import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Inbox, Phone, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CrudTable } from "@/components/admin/CrudTable";
import { PageHeader } from "@/components/admin/PageHeader";
import { adminGetAllLeads, adminUpdateLeadStatus, adminDeleteLead } from "@/lib/admin/actions";
import type { Lead } from "@/lib/db/queries";

export const Route = createFileRoute("/admin/_authed/leads")({
  loader: () => adminGetAllLeads(),
  component: LeadsPage,
});

function LeadsPage() {
  const leads = Route.useLoaderData();
  const router = useRouter();
  const [viewing, setViewing] = useState<Lead | null>(null);

  async function handleToggleContacted(lead: Lead, contacted: boolean) {
    await adminUpdateLeadStatus({ data: { id: lead.id, status: contacted ? "contacted" : "new" } });
    toast.success(contacted ? "Marked as contacted" : "Marked as new");
    router.invalidate();
  }

  async function handleDelete(lead: Lead) {
    await adminDeleteLead({ data: { id: lead.id } });
    toast.success("Enquiry deleted");
    router.invalidate();
  }

  return (
    <div>
      <PageHeader
        title="Inquiries"
        description="Enquiries submitted through the website's 'Get Price List' form."
      />
      <div className="max-w-6xl">
        <CrudTable
          items={leads}
          getId={(l) => l.id}
          onEdit={setViewing}
          editAction={{ icon: Eye, label: "View" }}
          rowClickable
          onDelete={handleDelete}
          getDeleteConfirm={(l) => ({
            title: "Delete this enquiry?",
            description: `The enquiry from "${l.name}" will be permanently removed.`,
          })}
          toggle={{
            header: "Contacted",
            getValue: (l) => l.status === "contacted",
            onToggle: handleToggleContacted,
          }}
          emptyState={{
            icon: Inbox,
            title: "No enquiries yet",
            description: "Submissions from the site's enquiry form will show up here.",
          }}
          columns={[
            {
              header: "Name",
              cell: (l) => (
                <div>
                  <div className="font-medium">{l.name}</div>
                  <div className="text-xs text-muted-foreground">{l.business}</div>
                </div>
              ),
            },
            {
              header: "Phone",
              cell: (l) => (
                <a
                  href={`tel:+91${l.phone}`}
                  className="inline-flex items-center gap-1.5 text-primary hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Phone className="h-3.5 w-3.5" /> {l.phone}
                </a>
              ),
            },
            { header: "City", cell: (l) => l.city },
            { header: "Requirement", cell: (l) => <Badge variant="secondary">{l.requirement}</Badge> },
            {
              header: "Message",
              cell: (l) => (
                <span className="line-clamp-1 block max-w-[16rem] break-all text-muted-foreground">
                  {l.message || "—"}
                </span>
              ),
            },
            {
              header: "Submitted",
              cell: (l) => format(new Date(l.createdAt), "d MMM yyyy, h:mm a"),
            },
          ]}
        />
      </div>

      <Dialog open={viewing !== null} onOpenChange={(o) => !o && setViewing(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{viewing?.name}</DialogTitle>
          </DialogHeader>
          {viewing && (
            <div className="space-y-3 text-sm">
              <Detail label="Business" value={viewing.business} />
              <Detail
                label="Phone"
                value={
                  <a href={`tel:+91${viewing.phone}`} className="text-primary hover:underline">
                    {viewing.phone}
                  </a>
                }
              />
              <Detail label="City" value={viewing.city} />
              <Detail label="Monthly requirement" value={viewing.requirement} />
              <Detail label="Message" value={viewing.message || "—"} />
              <Detail label="Submitted" value={format(new Date(viewing.createdAt), "d MMM yyyy, h:mm a")} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="mt-0.5">{value}</div>
    </div>
  );
}
