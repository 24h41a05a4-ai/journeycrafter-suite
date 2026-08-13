import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { ROLE_LABELS } from "@/lib/roles";
import {
  APPROVALS,
  AUDIT_EVENTS,
  EXAMS,
  GRADING_QUEUE,
  INCIDENTS,
  LIVE_CANDIDATES,
  QUESTION_BANK,
  RESULTS,
  USERS,
} from "@/lib/mock-data";
import {
  DataTable,
  PageHeader,
  Panel,
  RiskBar,
  Stat,
  Tag,
  Td,
  statusTone,
} from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/")({
  head: () => ({
    meta: [
      { title: "Dashboard — ZTAP workspace" },
      {
        name: "description",
        content: "Role-aware ZTAP dashboard: exam status, proctoring signals, grading load and audit activity.",
      },
      { property: "og:title", content: "Dashboard — ZTAP workspace" },
      { property: "og:description", content: "Role-aware overview of exams, proctoring and integrity." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <>
      <PageHeader
        eyebrow={ROLE_LABELS[user.role]}
        title={`Welcome back, ${user.name.split(" ").slice(-1)[0]}`}
        description="Everything below is scoped to your role by least-privilege RBAC. Actions you take are appended to the tamper-evident audit trail."
        actions={<Tag tone="success">MFA verified</Tag>}
      />
      {user.role === "STUDENT" ? <StudentHome /> : null}
      {user.role === "FACULTY" ? <FacultyHome /> : null}
      {user.role === "EXAMINER" ? <ExaminerHome /> : null}
      {user.role === "PROCTOR" ? <ProctorHome /> : null}
      {user.role === "ADMIN" ? <AdminHome /> : null}
      {user.role === "CONTROLLER" ? <ControllerHome /> : null}
      {user.role === "AUDITOR" ? <AuditorHome /> : null}
    </>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}

function StudentHome() {
  const live = EXAMS.find((e) => e.status === "LIVE")!;
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Upcoming exams" value={2} hint="Next: CS204 · 14 Aug 09:30" tone="primary" />
        <Stat label="Live now" value={1} hint="CS212 window closes 15:00" tone="warning" />
        <Stat label="Published results" value={2} hint="Average 82%" tone="success" />
        <Stat label="Integrity flags" value={0} hint="Clean record" tone="success" />
      </Grid>

      <Panel
        title="Live examination"
        subtitle={`${live.code} · ${live.title}`}
        actions={
          <Button asChild size="sm">
            <Link to="/app/exams/$examId/precheck" params={{ examId: live.id }}>
              Start pre-check <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        }
      >
        <dl className="grid gap-4 sm:grid-cols-4">
          {[
            ["Window", live.window],
            ["Duration", `${live.duration} min`],
            ["Composition", live.mix],
            ["Proctoring", live.proctoring],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="label-mono">{k}</dt>
              <dd className="mt-1.5 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel title="Recent results">
        <DataTable columns={["Exam", "Score", "Grade", "Status"]}>
          {RESULTS.map((r) => (
            <tr key={r.exam}>
              <Td>
                <p className="text-sm">{r.title}</p>
                <p className="label-mono mt-1">{r.exam}</p>
              </Td>
              <Td className="font-mono tabular-nums">{r.score === null ? "—" : `${r.score}/${r.max}`}</Td>
              <Td className="font-mono">{r.grade}</Td>
              <Td>
                <Tag tone={statusTone(r.status)}>{r.status.replaceAll("_", " ")}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </div>
  );
}

function FacultyHome() {
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Questions authored" value={218} hint="6 awaiting review" tone="primary" />
        <Stat label="Coding questions" value={34} hint="7 languages enabled" />
        <Stat label="Exams in build" value={3} hint="1 submitted for approval" tone="warning" />
        <Stat label="Pool coverage" value="92%" hint="All Bloom levels covered" tone="success" />
      </Grid>
      <Panel
        title="Question bank activity"
        actions={
          <Button asChild size="sm" variant="secondary">
            <Link to="/app/questions">Open bank</Link>
          </Button>
        }
      >
        <DataTable columns={["ID", "Question", "Type", "Difficulty", "Status"]}>
          {QUESTION_BANK.slice(0, 5).map((q) => (
            <tr key={q.id}>
              <Td className="label-mono">{q.id}</Td>
              <Td className="max-w-sm truncate">{q.stem}</Td>
              <Td className="font-mono text-xs">{q.type}</Td>
              <Td>
                <Tag tone={statusTone(q.difficulty)}>{q.difficulty}</Tag>
              </Td>
              <Td>
                <Tag tone={statusTone(q.status)}>{q.status}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </div>
  );
}

function ExaminerHome() {
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Awaiting grading" value={41} hint="18 essays · 23 short text" tone="warning" />
        <Stat label="Hybrid code reviews" value={9} hint="Partial credit pending" tone="primary" />
        <Stat label="Graded today" value={62} hint="Avg 3m 20s per answer" tone="success" />
        <Stat label="Disputes open" value={2} hint="SLA 48h" tone="danger" />
      </Grid>
      <Panel
        title="Grading queue"
        subtitle="Candidate identity is masked until marks are locked"
        actions={
          <Button asChild size="sm">
            <Link to="/app/grading">Start grading</Link>
          </Button>
        }
      >
        <DataTable columns={["Submission", "Candidate", "Question", "Max", "Status"]}>
          {GRADING_QUEUE.map((g) => (
            <tr key={g.id}>
              <Td className="label-mono">{g.id}</Td>
              <Td>{g.candidate}</Td>
              <Td>{g.question}</Td>
              <Td className="font-mono tabular-nums">{g.max}</Td>
              <Td>
                <Tag tone={statusTone(g.status)}>{g.status.replaceAll("_", " ")}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </div>
  );
}

function ProctorHome() {
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Candidates monitored" value={126} hint="EX-4380 · OS Unit Test 2" tone="primary" />
        <Stat label="Open flags" value={11} hint="3 critical" tone="danger" />
        <Stat label="Sessions locked" value={1} hint="Awaiting controller" tone="warning" />
        <Stat label="Avg risk score" value={31} hint="Below threshold (50)" tone="success" />
      </Grid>
      <Panel
        title="Highest-risk candidates"
        actions={
          <Button asChild size="sm">
            <Link to="/app/proctoring">Open live wall</Link>
          </Button>
        }
      >
        <DataTable columns={["Candidate", "Seat", "Risk", "Flags", "State"]}>
          {[...LIVE_CANDIDATES]
            .sort((a, b) => b.risk - a.risk)
            .slice(0, 5)
            .map((c) => (
              <tr key={c.id}>
                <Td>
                  <p className="text-sm">{c.name}</p>
                  <p className="label-mono mt-1">{c.id}</p>
                </Td>
                <Td className="font-mono text-xs">{c.seat}</Td>
                <Td>
                  <RiskBar value={c.risk} />
                </Td>
                <Td className="font-mono tabular-nums">{c.flags}</Td>
                <Td>
                  <Tag tone={statusTone(c.state)}>{c.state.replaceAll("_", " ")}</Tag>
                </Td>
              </tr>
            ))}
        </DataTable>
      </Panel>
    </div>
  );
}

function AdminHome() {
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Active users" value={USERS.length * 184} hint="Across 7 roles" tone="primary" />
        <Stat label="MFA enrolment" value="98.4%" hint="1 pending enrolment" tone="warning" />
        <Stat label="Service health" value="All green" hint="CES queue depth 3" tone="success" />
        <Stat label="Audit events / 24h" value="12,904" hint="Chain verified" tone="success" />
      </Grid>
      <Panel
        title="Recent role & access changes"
        actions={
          <Button asChild size="sm" variant="secondary">
            <Link to="/app/users">Manage users</Link>
          </Button>
        }
      >
        <DataTable columns={["User", "Email", "Role", "MFA", "State"]}>
          {USERS.slice(0, 5).map((u) => (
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
            </tr>
          ))}
        </DataTable>
      </Panel>
    </div>
  );
}

function ControllerHome() {
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Pending approvals" value={3} hint="1 disciplinary case" tone="warning" />
        <Stat label="Exams this week" value={9} hint="2 live now" tone="primary" />
        <Stat label="Results published" value={14} hint="Last: EX-4109" tone="success" />
        <Stat label="Malpractice cases" value={4} hint="1 escalated" tone="danger" />
      </Grid>
      <Panel
        title="Approval inbox"
        actions={
          <Button asChild size="sm">
            <Link to="/app/approvals">Review all</Link>
          </Button>
        }
      >
        <DataTable columns={["Ref", "Subject", "Type", "Raised by", "State"]}>
          {APPROVALS.map((a) => (
            <tr key={a.id}>
              <Td className="label-mono">{a.id}</Td>
              <Td>{a.subject}</Td>
              <Td className="font-mono text-xs">{a.kind}</Td>
              <Td className="font-mono text-xs">{a.raisedBy}</Td>
              <Td>
                <Tag tone={statusTone(a.state)}>{a.state}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </div>
  );
}

function AuditorHome() {
  return (
    <div className="space-y-6">
      <Grid>
        <Stat label="Chain integrity" value="Verified" hint="Head #918,402" tone="success" />
        <Stat label="Events reviewed" value="3,118" hint="Read-only access" tone="primary" />
        <Stat label="Anomalies" value={2} hint="Both explained" tone="warning" />
        <Stat label="Retention" value="7 yrs" hint="Policy compliant" />
      </Grid>
      <Panel
        title="Latest audit events"
        subtitle="Append-only · hash-chained · read-only for auditors"
        actions={
          <Button asChild size="sm" variant="secondary">
            <Link to="/app/audit">Open trail</Link>
          </Button>
        }
      >
        <DataTable columns={["#", "Timestamp", "Actor", "Action", "Hash"]}>
          {AUDIT_EVENTS.map((e) => (
            <tr key={e.seq}>
              <Td className="font-mono tabular-nums">{e.seq.toLocaleString()}</Td>
              <Td className="font-mono text-xs">{e.at}</Td>
              <Td className="font-mono text-xs">{e.actor}</Td>
              <Td>{e.action}</Td>
              <Td className="font-mono text-xs text-muted-foreground">{e.hash}</Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </div>
  );
}
