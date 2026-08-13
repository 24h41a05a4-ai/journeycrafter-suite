import { createFileRoute } from "@tanstack/react-router";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { USERS } from "@/lib/mock-data";
import { ROLE_LABELS, type Role } from "@/lib/roles";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";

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
  { role: "STUDENT", scope: "Own attempts, own results" },
  { role: "FACULTY", scope: "Question bank (author), exam drafts" },
  { role: "EXAMINER", scope: "Masked answers, marks, comments" },
  { role: "PROCTOR", scope: "Live sessions, flags, session lock" },
  { role: "CONTROLLER", scope: "Approvals, publication, disciplinary" },
  { role: "AUDITOR", scope: "Read-only audit trail & analytics" },
  { role: "ADMIN", scope: "Accounts, roles, platform configuration" },
];

function UsersScreen() {
  return (
    <>
      <PageHeader
        eyebrow="Administrator"
        title="Users & roles"
        description="Roles are stored separately from profiles and evaluated server-side. Administrators cannot read exam content or candidate answers."
        actions={
          <Button size="sm">
            <UserPlus className="size-4" /> Invite user
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Accounts" value="1,288" tone="primary" />
        <Stat label="MFA enrolled" value="98.4%" tone="success" />
        <Stat label="Locked accounts" value={3} tone="warning" />
        <Stat label="Privileged roles" value={12} tone="danger" />
      </div>

      <Panel title="Accounts">
        <DataTable columns={["User", "Email", "Role", "MFA", "State", ""]}>
          {USERS.map((u) => (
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
                  <Button size="sm" variant="secondary">
                    Edit role
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive">
                    Suspend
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
    </>
  );
}
