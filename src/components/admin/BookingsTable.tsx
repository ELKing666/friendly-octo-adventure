import { useMemo, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Search, Trash2, Eye, Archive, Check } from "lucide-react";
import { adminUpdateStatus, adminDelete } from "@/lib/admin-api";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { DetailDrawer } from "./DetailDrawer";

export type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  service: string;
  preferred_date: string | null;
  group_size: number | null;
  message: string | null;
  status: string;
  created_at: string;
};

export function BookingsTable({
  rows,
  code,
  onChanged,
}: {
  rows: Booking[];
  code: string;
  onChanged: () => void;
}) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<string>("all");
  const [selected, setSelected] = useState<Booking | null>(null);
  const [toDelete, setToDelete] = useState<Booking | null>(null);

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (status !== "all" && r.status !== status) return false;
      if (!ql) return true;
      return [r.name, r.phone, r.message, r.service, r.email]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(ql));
    });
  }, [rows, q, status]);

  async function setRowStatus(id: string, next: "read" | "archived") {
    try {
      await adminUpdateStatus(code, "bookings", id, next);
      toast.success(`Marked ${next}`);
      onChanged();
    } catch (e: any) {
      toast.error(e?.message ?? "Failed");
    }
  }

  async function deleteRow(id: string) {
    try {
      await adminDelete(code, "bookings", id);
      toast.success("Deleted");
      onChanged();
    } catch (e: any) {
      toast.error(e?.message ?? "Failed");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search name, phone, message, service…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="pl-9"
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-10 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="all">All</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      <div className="rounded-2xl border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Date wanted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                  No bookings.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((r) => (
              <TableRow key={r.id} className={r.status === "new" ? "font-medium" : ""}>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {format(new Date(r.created_at), "yyyy-MM-dd HH:mm")}
                </TableCell>
                <TableCell>{r.name}</TableCell>
                <TableCell className="capitalize">{r.service}</TableCell>
                <TableCell>{r.phone ?? "—"}</TableCell>
                <TableCell>{r.preferred_date ?? "—"}</TableCell>
                <TableCell>
                  <Badge variant={r.status === "new" ? "default" : "secondary"}>
                    {r.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <button
                      title="View"
                      onClick={() => setSelected(r)}
                      className="rounded p-2 hover:bg-muted"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    {r.status !== "read" && (
                      <button
                        title="Mark as read"
                        onClick={() => setRowStatus(r.id, "read")}
                        className="rounded p-2 hover:bg-muted"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    {r.status !== "archived" && (
                      <button
                        title="Archive"
                        onClick={() => setRowStatus(r.id, "archived")}
                        className="rounded p-2 hover:bg-muted"
                      >
                        <Archive className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      title="Delete"
                      onClick={() => setToDelete(r)}
                      className="rounded p-2 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <DetailDrawer
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
        title={`Booking — ${selected?.name ?? ""}`}
        fields={
          selected
            ? [
                { label: "Submitted", value: format(new Date(selected.created_at), "PPpp") },
                { label: "Name", value: selected.name },
                { label: "Email", value: selected.email },
                { label: "Phone", value: selected.phone },
                { label: "Service", value: selected.service },
                { label: "Preferred date", value: selected.preferred_date },
                { label: "Group size", value: selected.group_size },
                { label: "Message", value: selected.message },
                { label: "Status", value: selected.status },
              ]
            : []
        }
      />

      <AlertDialog open={!!toDelete} onOpenChange={(v) => !v && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this booking?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the booking from <strong>{toDelete?.name}</strong>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (toDelete) deleteRow(toDelete.id);
                setToDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
