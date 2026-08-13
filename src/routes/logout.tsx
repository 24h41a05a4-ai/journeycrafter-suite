import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { LogOut, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { Tag } from "@/components/ztap/primitives";

export const Route = createFileRoute("/logout")({
  head: () => ({
    meta: [
      { title: "Sign out — ZTAP" },
      {
        name: "description",
        content: "End your ZTAP session securely: tokens revoked, caches cleared, event audited.",
      },
      { property: "og:title", content: "Sign out — ZTAP" },
      { property: "og:description", content: "End your ZTAP session securely." },
    ],
  }),
  component: LogoutScreen,
});

function LogoutScreen() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  return (
    <div className="grid-backdrop grid min-h-screen place-items-center px-5 py-12">
      <div className="panel w-full max-w-md p-8 text-center">
        {done || !user ? (
          <div className="space-y-4">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-success/12 text-success">
              <ShieldCheck className="size-6" />
            </div>
            <h1 className="text-xl font-semibold">Session terminated</h1>
            <p className="text-sm text-muted-foreground">
              Access and refresh tokens revoked, cached exam material purged from this device, and a
              <span className="font-mono"> SESSION_TERMINATED </span>
              event appended to the audit trail.
            </p>
            <Button asChild className="w-full">
              <Link to="/">Return to sign in</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-destructive/12 text-destructive">
              <LogOut className="size-6" />
            </div>
            <Tag tone="warning">Confirm sign out</Tag>
            <h1 className="text-xl font-semibold">Sign out of ZTAP?</h1>
            <p className="text-sm text-muted-foreground">
              You are signed in as <span className="font-medium text-foreground">{user.name}</span>.
              Any in-progress examination attempt will be suspended and flagged for proctor review.
            </p>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => navigate({ to: "/app" })}
              >
                Stay signed in
              </Button>
              <Button
                variant="destructive"
                className="flex-1"
                onClick={() => {
                  signOut();
                  setDone(true);
                }}
              >
                Sign out
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
