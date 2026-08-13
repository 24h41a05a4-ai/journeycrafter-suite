import { createFileRoute, Link } from "@tanstack/react-router";
import { Laptop, KeyRound, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { ROLE_LABELS } from "@/lib/roles";
import { DataTable, PageHeader, Panel, Tag, Td } from "@/components/ztap/primitives";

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

function Profile() {
  const { user } = useAuth();
  if (!user) return null;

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
              <Input id="name" defaultValue={user.name} />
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
          <Button size="sm" className="mt-5">
            Save profile
          </Button>
        </Panel>

        <Panel title="Authentication factors">
          <ul className="space-y-3">
            {[
              { icon: KeyRound, t: "Password", d: "Changed 42 days ago", action: "Change" },
              { icon: Smartphone, t: "Authenticator app", d: "TOTP · Pixel 8", action: "Re-enrol" },
              { icon: Laptop, t: "Trusted device", d: "This browser · valid 30 days", action: "Revoke" },
            ].map((f) => (
              <li key={f.t} className="flex items-center gap-3 rounded-lg border border-border bg-surface/60 p-4">
                <f.icon className="size-4 shrink-0 text-primary" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{f.t}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{f.d}</p>
                </div>
                <Button size="sm" variant="secondary">
                  {f.action}
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Active sessions" subtitle="Zero-trust: each session is re-verified continuously">
        <DataTable columns={["Device", "Location", "Started", "State", ""]}>
          {[
            ["Chrome · Windows 11", "Hyderabad, IN", "Today 14:02", "CURRENT"],
            ["Safari · iPhone", "Hyderabad, IN", "12 Aug 19:41", "IDLE"],
          ].map((s) => (
            <tr key={s[0] as string}>
              <Td>{s[0]}</Td>
              <Td className="text-xs text-muted-foreground">{s[1]}</Td>
              <Td className="font-mono text-xs">{s[2]}</Td>
              <Td>
                <Tag tone={s[3] === "CURRENT" ? "success" : "neutral"}>{s[3]}</Tag>
              </Td>
              <Td>
                <Button size="sm" variant="ghost" className="text-destructive">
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
