import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { USERS } from "@/lib/mock-data";
import { ROLE_LABELS, ROLES, type Role } from "@/lib/roles";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";
import { refId } from "@/lib/actions";

export const Route = createFileRoute("/app/users")({
  head: () => ({
    meta: [
      { title: "Users & roles — ZTAP admin" },
      {
        name: "description",
        content: "Administer accounts, role assignments, MFA enrolment and least-privilege access across the platform.",
      },
      { property: "og:title", content: "Users & roles — ZTAP admin" },
      { property: "og:description", content: "Account, role and MFA administration." },
    ],
  }),
  component: UsersScreen,
});

const PERMISSIONS: { role: Role; scope: string }[] = [
  { role: "STUDENT", scope: "Own attempts, own answers, own results" },
  { role: "FACULTY", scope: "Question bank, exam config, grading, result sheets" },
  { role: "PROCTOR", scope: "Live sessions, integrity signals, session lock" },
  { role: "ADMIN", scope: "Accounts, roles, approvals, platform configuration" },
];

type Account = { id: string; name: string; email: string; role: string; mfa: boolean; state: string };

const ROLE_OPTIONS: Role[] = ROLES ?? ["STUDENT", "FACULTY", "PROCTOR", "ADMIN"];

function UsersScreen() {
  const [accounts, setAccounts] = useState<Account[]>(USERS as Account[]);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "STUDENT" as string });
  const [editing, setEditing] = useState<Account | null>(null);
  const [editRole, setEditRole] = useState<string>("STUDENT");

  const invite = () => {
    if (!form.name.trim() || !form.email.includes("@")) {
      toast.error("Enter a full name and a valid email address");
      return;
    }
    const account: Account = {
      id: refId(form.role.slice(0, 3).toUpperCase()),
      name: form.name.trim(),
      email: form.email.trim(),
      role: form.role,
      mfa: false,
      state: "MFA_PENDING",
    };
    setAccounts((a) => [account, ...a]);
    setInviteOpen(false);
    setForm({ name: "", email: "", role: "STUDENT" });
    toast.success(`Invitation sent to ${account.email}`, {
      description: `${account.id} created as ${account.role} · MFA enrolment pending`,
    });
  };

  const saveRole = () => {
    if (!editing) return;
    setAccounts((a) => a.map((u) => (u.id === editing.id ? { ...u, role: editRole } : u)));
    toast.success(`${editing.name} is now ${editRole}`, { description: "Role change written to the audit trail" });
    setEditing(null);
  };

  const toggleState = (u: Account) => {
    const next = u.state === "SUSPENDED" ? "ACTIVE" : "SUSPENDED";
    setAccounts((a) => a.map((x) => (x.id === u.id ? { ...x, state: next } : x)));
    toast[next === "SUSPENDED" ? "warning" : "success"](
      `${u.name} ${next === "SUSPENDED" ? "suspended" : "reactivated"}`,
      { description: next === "SUSPENDED" ? "All active sessions revoked" : "Sign-in re-enabled" },
    );
  };

  return (
    <>
      <PageHeader
        eyebrow="Administrator"
        title="Users & roles"
        description="Roles are stored separately from profiles and evaluated server-side. Administrators cannot read exam content or candidate answers."
        actions={
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <UserPlus className="size-4" /> Invite user
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Accounts" value={accounts.length} tone="primary" />
        <Stat
          label="MFA enrolled"
          value={`${Math.round((accounts.filter((u) => u.mfa).length / accounts.length) * 100)}%`}
          tone="success"
        />
        <Stat label="Suspended" value={accounts.filter((u) => u.state === "SUSPENDED").length} tone="warning" />
        <Stat label="Privileged roles" value={accounts.filter((u) => u.role === "ADMIN").length} tone="danger" />
      </div>

      <Panel title="Accounts">
        <DataTable columns={["User", "Email", "Role", "MFA", "State", ""]}>
          {accounts.map((u) => (
            <tr key={u.id}>
              <Td>
                <p className="text-sm">{u.name}</p>
                <p className="label-mono mt-1">{u.id}</p>
              </Td>
              <Td className="font-mono text-xs">{u.email}</Td>
              <Td>{u.role}</Td>
              <Td>
                <Tag tone={u.mfa ? "success" : "warning"}>{u.mfa ? "enrolled" : "pending"}</Tag>
              </Td>
              <Td>
                <Tag tone={statusTone(u.state)}>{u.state.replaceAll("_", " ")}</Tag>
              </Td>
              <Td>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setEditing(u);
                      setEditRole(u.role);
                    }}
                  >
                    Edit role
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className={u.state === "SUSPENDED" ? "text-success" : "text-destructive"}
                    onClick={() => toggleState(u)}
                  >
                    {u.state === "SUSPENDED" ? "Reactivate" : "Suspend"}
                  </Button>
                </div>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Panel title="Role permission matrix" subtitle="Least privilege · separation of duties">
        <DataTable columns={["Role", "Description", "Data scope"]}>
          {PERMISSIONS.map((p) => (
            <tr key={p.role}>
              <Td className="font-mono text-xs">{p.role}</Td>
              <Td>{ROLE_LABELS[p.role]}</Td>
              <Td className="text-muted-foreground">{p.scope}</Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite user</DialogTitle>
            <DialogDescription>
              The account is created in MFA-pending state; the invitee must enrol a factor before first sign-in.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="inv-name">Full name</Label>
              <Input
                id="inv-name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="R. Kavya"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inv-mail">Email</Label>
              <Input
                id="inv-mail"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="name@ztap.edu"
              />
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={form.role} onValueChange={(v) => setForm((f) => ({ ...f, role: v }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLE_OPTIONS.map((r) => (
                    <SelectItem key={r} value={r}>
                      {ROLE_LABELS[r]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setInviteOpen(false)}>
              Cancel
            </Button>
            <Button onClick={invite}>Send invitation</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit role — {editing?.name}</DialogTitle>
            <DialogDescription>Role changes take effect on the next token refresh and are audited.</DialogDescription>
          </DialogHeader>
          <Select value={editRole} onValueChange={setEditRole}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ROLE_OPTIONS.map((r) => (
                <SelectItem key={r} value={r}>
                  {ROLE_LABELS[r]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DialogFooter>
            <Button variant="secondary" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={saveRole}>Save role</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
