import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MailCheck, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tag } from "@/components/ztap/primitives";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your password — ZTAP" },
      {
        name: "description",
        content:
          "Request a secure, time-limited password reset link for your ZTAP zero-trust assessment account.",
      },
      { property: "og:title", content: "Reset your password — ZTAP" },
      {
        property: "og:description",
        content: "Request a time-limited password reset link for your ZTAP account.",
      },
    ],
  }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <div className="grid-backdrop grid min-h-screen place-items-center px-5 py-12">
      <div className="panel w-full max-w-md p-8">
        {sent ? (
          <div className="space-y-4 text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-success/12 text-success">
              <MailCheck className="size-6" />
            </div>
            <h1 className="text-xl font-semibold">Reset link sent</h1>
            <p className="text-sm text-muted-foreground">
              If <span className="font-mono">{email || "your address"}</span> matches an active
              account, a single-use link valid for 15 minutes has been emailed. The request is
              recorded in the audit trail.
            </p>
            <Button asChild variant="secondary" className="w-full">
              <Link to="/">Back to sign in</Link>
            </Button>
          </div>
        ) : (
          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div>
              <Tag tone="primary">Account recovery</Tag>
              <h1 className="mt-3 text-xl font-semibold">Reset your password</h1>
              <p className="mt-1.5 text-xs text-muted-foreground">
                We never reveal whether an address exists. MFA is still required after reset.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Institutional email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Send reset link
            </Button>
            <Link
              to="/"
              className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" /> Back to sign in
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
