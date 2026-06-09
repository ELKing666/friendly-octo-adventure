import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { adminVerifyCode } from "@/lib/admin-api";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Login — Noon" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("admin_code")) {
      navigate({ to: "/admin" });
    }
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const ok = await adminVerifyCode(code);
      if (!ok) {
        toast.error("Invalid code");
        return;
      }
      sessionStorage.setItem("admin_code", code);
      navigate({ to: "/admin" });
    } catch {
      toast.error("Invalid code");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-5 rounded-3xl border border-border bg-card p-8 shadow-sm"
      >
        <div className="text-center">
          <h1 className="font-display text-3xl font-semibold">Admin Login</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter the access code to continue
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="code">Access code</Label>
          <Input
            id="code"
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            autoFocus
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:brightness-105 disabled:opacity-60"
        >
          {loading ? "..." : "Enter"}
        </button>
      </form>
    </div>
  );
}
