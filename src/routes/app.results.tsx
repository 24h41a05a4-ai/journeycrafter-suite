import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { downloadCsv } from "@/lib/actions";
import { useAuth } from "@/lib/auth";
import { RESULTS } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/results")({
  head: () => ({
    meta: [
      { title: "Results — ZTAP" },
      {
        name: "description",
        content: "Published result sheets with per-section breakdown, integrity status and grievance window.",
      },
      { property: "og:title", content: "Results — ZTAP" },
      { property: "og:description", content: "Published results, breakdowns and integrity status." },
    ],
  }),
  component: Results,
});

function Results() {
  const { user } = useAuth();
  const examiner = user?.role === "FACULTY";

  return (
    <>
      <PageHeader
        eyebrow={examiner ? "Examiner" : "Candidate"}
        title={examiner ? "Result sheets" : "My results"}
        description={
          examiner
            ? "Result sheets you have signed off. Any amendment after publication requires a controller-approved reason and is audited."
            : "Results appear once the Examination Controller publishes them. Raise a grievance within 72 hours of publication."
        }
        actions={
          examiner ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                downloadCsv("ztap-result-sheet.csv", [
                  ["Exam", "Title", "Score", "Max", "Grade", "Integrity", "Status"],
                  ...RESULTS.map((r) => [r.exam, r.title, r.score, r.max, r.grade, r.integrity, r.status]),
                ]);
                toast.success("Result sheet exported", { description: `${RESULTS.length} rows · ztap-result-sheet.csv` });
              }}
            >
              Export CSV
            </Button>
          ) : null
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Exams evaluated" value={3} tone="primary" />
        <Stat label="Average score" value="82%" tone="success" hint="Cohort average 71%" />
        <Stat label="Pending publication" value={1} tone="warning" hint="EX-4380" />
      </div>

      <Panel title="Result sheet">
        <DataTable columns={["Exam", "Score", "Grade", "Integrity", "Status"]}>
          {RESULTS.map((r) => (
            <tr key={r.exam}>
              <Td>
                <p className="text-sm">{r.title}</p>
                <p className="label-mono mt-1">{r.exam}</p>
              </Td>
              <Td className="font-mono tabular-nums">{r.score === null ? "—" : `${r.score}/${r.max}`}</Td>
              <Td className="font-mono">{r.grade}</Td>
              <Td>
                <Tag tone={statusTone(r.integrity)}>{r.integrity}</Tag>
              </Td>
              <Td>
                <Tag tone={statusTone(r.status)}>{r.status.replaceAll("_", " ")}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Panel title="Section breakdown — EX-4109 Computer Networks" subtitle="35 MCQ · 15 text · 5 coding">
        <div className="space-y-4">
          {[
            { s: "MCQ (auto-graded)", got: 32, max: 35 },
            { s: "Free text (examiner graded)", got: 34, max: 45 },
            { s: "Coding (hidden test cases)", got: 18, max: 20 },
          ].map((row) => (
            <div key={row.s}>
              <div className="flex items-center justify-between text-sm">
                <span>{row.s}</span>
                <span className="font-mono tabular-nums text-muted-foreground">
                  {row.got}/{row.max}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${(row.got / row.max) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </>
  );
}
