import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { EXAMS } from "@/lib/mock-data";
import { PageHeader, Panel, Tag, statusTone } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/exams/")({
  head: () => ({
    meta: [
      { title: "My exams — ZTAP" },
      {
        name: "description",
        content: "Scheduled, live and completed examinations with windows, composition and proctoring mode.",
      },
      { property: "og:title", content: "My exams — ZTAP" },
      { property: "og:description", content: "Your examination schedule and attempt status." },
    ],
  }),
  component: ExamsList,
});

function ExamsList() {
  return (
    <>
      <PageHeader
        eyebrow="Candidate"
        title="My exams"
        description="Question papers are sealed until your pre-check passes and the exam window opens. Attempts are bound to this device and session."
      />
      <div className="grid gap-4">
        {EXAMS.map((e) => (
          <Panel key={e.id}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tone={statusTone(e.status)}>{e.status.replaceAll("_", " ")}</Tag>
                  <span className="label-mono">
                    {e.code} · {e.id}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold">{e.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{e.window}</p>
                <dl className="mt-4 grid gap-4 sm:grid-cols-4">
                  {[
                    ["Duration", `${e.duration} min`],
                    ["Questions", `${e.questions}`],
                    ["Total marks", `${e.marks}`],
                    ["Composition", e.mix],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="label-mono">{k}</dt>
                      <dd className="mt-1 text-sm">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="flex flex-col gap-2">
                {e.status === "LIVE" ? (
                  <Button asChild>
                    <Link to="/app/exams/$examId/precheck" params={{ examId: e.id }}>
                      Start pre-check
                    </Link>
                  </Button>
                ) : e.status === "SCHEDULED" ? (
                  <Button variant="secondary" disabled>
                    Opens 14 Aug 09:30
                  </Button>
                ) : (
                  <Button asChild variant="secondary">
                    <Link to="/app/results">View result</Link>
                  </Button>
                )}
                <p className="text-center text-xs text-muted-foreground">{e.proctoring}</p>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
