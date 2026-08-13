import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EXAMS } from "@/lib/mock-data";
import { Panel, Tag } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/exams/$examId/submitted")({
  head: () => ({
    meta: [
      { title: "Attempt submitted — ZTAP" },
      {
        name: "description",
        content: "Submission receipt with sealed answer hash, proctoring summary and result timeline.",
      },
      { property: "og:title", content: "Attempt submitted — ZTAP" },
      { property: "og:description", content: "Your exam attempt has been sealed and receipted." },
    ],
  }),
  component: Submitted,
});

function Submitted() {
  const { examId } = Route.useParams();
  const exam = EXAMS.find((e) => e.id === examId) ?? EXAMS[0]!;

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-6">
      <div className="text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-success/12 text-success">
          <CheckCircle2 className="size-7" />
        </div>
        <h1 className="mt-5 text-2xl font-semibold">Attempt submitted</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {exam.code} · {exam.title}
        </p>
      </div>

      <Panel title="Submission receipt" subtitle="Keep this reference for any grievance">
        <dl className="grid gap-4 sm:grid-cols-2">
          {[
            ["Session", "SES-99120"],
            ["Submitted at", "13 Aug 2026 14:58:02 IST"],
            ["Answers sealed (SHA-256)", "e91f…7c04"],
            ["Answered", `28 of ${exam.questions}`],
            ["Auto-graded score", "Pending publication"],
            ["Proctor flags", "0"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="label-mono">{k}</dt>
              <dd className="mt-1.5 font-mono text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel title="What happens next">
        <ol className="space-y-3 text-sm text-muted-foreground">
          {[
            "Auto-graded MCQ and coding answers are scored against hidden test cases.",
            "Free-text answers enter the examiner grading queue (identity masked).",
            "The Examination Controller reviews and approves the result sheet.",
            "You are notified when the result is published to your dashboard.",
          ].map((s, i) => (
            <li key={s} className="flex gap-3">
              <Tag tone="primary">{i + 1}</Tag>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </Panel>

      <div className="flex gap-2">
        <Button asChild variant="secondary" className="flex-1">
          <Link to="/app/exams">Back to my exams</Link>
        </Button>
        <Button asChild className="flex-1">
          <Link to="/app/results">View results</Link>
        </Button>
      </div>
    </div>
  );
}
