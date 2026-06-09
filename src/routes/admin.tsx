import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { BookingsTable, type Booking } from "@/components/admin/BookingsTable";
import { MessagesTable, type Message } from "@/components/admin/MessagesTable";
import { GalleryAdmin } from "@/components/admin/GalleryAdmin";
import { adminListBookings, adminListMessages } from "@/lib/admin-api";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Noon" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState<string | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const c = sessionStorage.getItem("admin_code");
    if (!c) {
      navigate({ to: "/auth" });
      return;
    }
    setCode(c);
  }, [navigate]);

  const fetchAll = useCallback(async () => {
    if (!code) return;
    setLoading(true);
    try {
      const [b, m] = await Promise.all([
        adminListBookings(code),
        adminListMessages(code),
      ]);
      setBookings(b as Booking[]);
      setMessages(m as Message[]);
    } catch {
      toast.error("Failed to load. Please re-enter the code.");
      sessionStorage.removeItem("admin_code");
      navigate({ to: "/auth" });
    } finally {
      setLoading(false);
    }
  }, [code, navigate]);

  useEffect(() => {
    if (code) fetchAll();
  }, [code, fetchAll]);

  function logout() {
    sessionStorage.removeItem("admin_code");
    navigate({ to: "/auth" });
  }

  if (!code) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  const newBookings = bookings.filter((r) => r.status === "new").length;
  const newMessages = messages.filter((r) => r.status === "new").length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="font-display text-2xl font-semibold">Admin Dashboard</h1>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:bg-muted"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Tabs defaultValue="bookings">
          <TabsList>
            <TabsTrigger value="bookings" className="gap-2">
              Bookings
              {newBookings > 0 && <Badge>{newBookings}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="messages" className="gap-2">
              Messages
              {newMessages > 0 && <Badge>{newMessages}</Badge>}
            </TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
          </TabsList>
          <TabsContent value="bookings" className="mt-6">
            {loading ? (
              <div className="py-12 text-center text-muted-foreground">Loading…</div>
            ) : (
              <BookingsTable rows={bookings} code={code} onChanged={fetchAll} />
            )}
          </TabsContent>
          <TabsContent value="messages" className="mt-6">
            {loading ? (
              <div className="py-12 text-center text-muted-foreground">Loading…</div>
            ) : (
              <MessagesTable rows={messages} code={code} onChanged={fetchAll} />
            )}
          </TabsContent>
          <TabsContent value="gallery" className="mt-6">
            <GalleryAdmin code={code} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
