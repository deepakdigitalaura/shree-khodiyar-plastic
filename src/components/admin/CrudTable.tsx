import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Pencil, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "./EmptyState";
import { ConfirmDeleteDialog } from "./ConfirmDeleteDialog";

type ToggleColumn<T> = {
  header: string;
  getValue: (row: T) => boolean;
  onToggle: (row: T, value: boolean) => void | Promise<void>;
};

type EmptyStateConfig = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function CrudTable<T>({
  items,
  columns,
  toggle,
  onEdit,
  onDelete,
  getId,
  getDeleteConfirm,
  emptyState,
  rowClickable,
  editAction = { icon: Pencil, label: "Edit" },
}: {
  items: T[];
  columns: { header: string; cell: (row: T) => ReactNode }[];
  toggle?: ToggleColumn<T>;
  onEdit: (row: T) => void;
  onDelete?: (row: T) => void;
  getId: (row: T) => string | number;
  getDeleteConfirm?: (row: T) => { title: string; description: string };
  emptyState?: EmptyStateConfig;
  rowClickable?: boolean;
  /** Customize the primary row action's icon/label — e.g. { icon: Eye, label: "View" } for read-only rows. */
  editAction?: { icon: LucideIcon; label: string };
}) {
  const [pendingDelete, setPendingDelete] = useState<T | null>(null);
  const colSpan = columns.length + (toggle ? 1 : 0) + 1;

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((c) => (
              <TableHead key={c.header}>{c.header}</TableHead>
            ))}
            {toggle && <TableHead>{toggle.header}</TableHead>}
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={colSpan}>
                {emptyState ? (
                  <EmptyState {...emptyState} />
                ) : (
                  <p className="py-8 text-center text-muted-foreground">No entries yet.</p>
                )}
              </TableCell>
            </TableRow>
          ) : (
            items.map((row) => (
              <TableRow
                key={getId(row)}
                onClick={rowClickable ? () => onEdit(row) : undefined}
                className={rowClickable ? "cursor-pointer" : undefined}
              >
                {columns.map((c) => (
                  <TableCell key={c.header}>{c.cell(row)}</TableCell>
                ))}
                {toggle && (
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Switch
                      checked={toggle.getValue(row)}
                      onCheckedChange={(v) => toggle.onToggle(row, v)}
                    />
                  </TableCell>
                )}
                <TableCell
                  className="flex justify-end gap-1 text-right"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(row)}
                        aria-label={editAction.label}
                      >
                        <editAction.icon className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{editAction.label}</TooltipContent>
                  </Tooltip>
                  {onDelete && (
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setPendingDelete(row)}
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Delete</TooltipContent>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      {onDelete && (
        <ConfirmDeleteDialog
          open={pendingDelete !== null}
          onOpenChange={(o) => !o && setPendingDelete(null)}
          title={pendingDelete && getDeleteConfirm ? getDeleteConfirm(pendingDelete).title : "Delete this item?"}
          description={
            pendingDelete && getDeleteConfirm
              ? getDeleteConfirm(pendingDelete).description
              : "This action cannot be undone."
          }
          onConfirm={() => {
            if (pendingDelete) onDelete(pendingDelete);
            setPendingDelete(null);
          }}
        />
      )}
    </>
  );
}
