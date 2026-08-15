import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Laptop, KeyRound, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { ROLE_LABELS } from "@/lib/roles";
import { DataTable, PageHeader, Panel, Tag, Td } from "@/components/ztap/primitives";
import { nowStamp } from "@/lib/actions";

export const Route = createFileRoute("/app/profile")({
  head: () => ({
    meta: [
      { title: "Profile & security — ZTAP" },
      {
        name: "description",
        content: "Manage your ZTAP profile, password, MFA devices and active zero-trust sessions.",
      },
      { property: "og:title", content: "Profile & security — ZTAP" },
      { property: "og:description", content: "Profile, MFA devices and active session management." },
    ],
  }),
  component: Profile,
});

const FACTORS = [
  { icon: KeyRound, t: "Password", d: "Changed 42 days ago", action: "Change" },
  { icon: Smartphone, t: "Authenticator app", d: "TOTP · Pixel 8", action: "Re-enrol" },
  { icon: Laptop, t: "Trusted device", d: "This browser · valid 30 days", action: "Revoke" },
];

const INITIAL_SESSIONS = [
  { device: "Chrome · Windows 11", loc: "Hyderabad, IN", started: "Today 14:02", state: "CURRENT" },
  { device: "Safari · iPhone", loc: "Hyderabad, IN", started: "12 Aug 19:41", state: "IDLE" },
];

function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  if (!user) return null;

  const saveProfile = () => {
    if (name.trim().length < 3) {
      toast.error("Full name must be at least 3 characters");
      return;
    }
    setSavedAt(nowStamp());
    toast.success("Profile saved", { description: `Display name updated to ${name.trim()}` });
  };

  const factorAction = (factor: string, action: string) => {
    if (action === "Change") {
      toast.info("Password reset link sent", { description: `Check ${user.email} — the link expires in 15 minutes.` });
      return;
    }
    if (action === "Re-enrol") {
      toast.success("Authenticator re-enrolment started", {
        description: "Scan the new QR code in your app; the old secret is revoked on first valid code.",
      });
      return;
    }
    toast.warning(`${factor} revoked`, { description: "This browser will require full MFA on the next sign-in." });
  };

  const revokeSession = (device: string, state: string) => {
    if (state === "CURRENT") {
      toast.error("Cannot revoke the current session", { description: "Use Sign out to end this session." });
      return;
    }
    setSessions((s) => s.filter((x) => x.device !== device));
    toast.success(`${device} signed out`, { description: "Refresh token revoked and cached exam material cleared." });
  };

  return (
    <>
      <PageHeader
        eyebrow={ROLE_LABELS[user.role]}
        title="Profile & security"
        description="Your identity, factors and devices. Role assignment can only be changed by an administrator."
        actions={<Tag tone="success">MFA enrolled</Tag>}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Identity">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="uid">User / roll ID</Label>
              <Input id="uid" defaultValue={user.id} readOnly className="font-mono" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mail">Email</Label>
              <Input id="mail" defaultValue={user.email} readOnly className="font-mono" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Input id="role" defaultValue={ROLE_LABELS[user.role]} readOnly />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <Button size="sm" onClick={saveProfile}>
              Save profile
            </Button>
            {savedAt ? <span className="label-mono">saved {savedAt}</span> : null}
          </div>
        </Panel>

        <Panel title="Authentication factors">
          <ul className="space-y-3">
            {FACTORS.map((f) => (
              <li key={f.t} className="flex items-center gap-3 rounded-lg border border-border bg-surface/60 p-4">
                <f.icon className="size-4 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{f.t}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{f.d}</p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => factorAction(f.t, f.action)}>
                  {f.action}
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Active sessions" subtitle="Zero-trust: each session is re-verified continuously">
        <DataTable columns={["Device", "Location", "Started", "State", ""]}>
          {sessions.map((s) => (
            <tr key={s.device}>
              <Td>{s.device}</Td>
              <Td className="text-xs text-muted-foreground">{s.loc}</Td>
              <Td className="font-mono text-xs">{s.started}</Td>
              <Td>
                <Tag tone={s.state === "CURRENT" ? "success" : "neutral"}>{s.state}</Tag>
              </Td>
              <Td>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive"
                  disabled={s.state === "CURRENT"}
                  onClick={() => revokeSession(s.device, s.state)}
                >
                  Revoke
                </Button>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Panel>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Finished working? End the session and clear cached exam material from this device.
          </p>
          <Button asChild variant="destructive" size="sm">
            <Link to="/logout">Sign out</Link>
          </Button>
        </div>
      </Panel>
    </>
  );
}
