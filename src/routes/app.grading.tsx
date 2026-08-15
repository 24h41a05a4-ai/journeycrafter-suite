import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { nowStamp } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { GRADING_QUEUE } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/grading")({
  head: () => ({
    meta: [
      { title: "Grading queue — ZTAP" },
      {
        name: "description",
        content: "Blind grading workspace for free-text answers and hybrid code review with rubric scoring and full traceability.",
      },
      { property: "og:title", content: "Grading queue — ZTAP" },
      { property: "og:description", content: "Blind grading with rubric scoring and audit traceability." },
    ],
  }),
  component: Grading,
});

const RUBRIC = [
  { c: "Identifies the four Coffman conditions", w: 3 },
  { c: "Correct prevention strategy with trade-off", w: 3 },
  { c: "Correct detection strategy with trade-off", w: 3 },
  { c: "Clarity and use of terminology", w: 1 },
];

function Grading() {
  const [queue, setQueue] = useState(GRADING_QUEUE.map((g) => ({ ...g })));
  const [selected, setSelected] = useState(GRADING_QUEUE[0]!.id);
  const [scores, setScores] = useState<number[]>([3, 2, 2, 1]);
  const [comments, setComments] = useState("");
  const [gradedToday, setGradedToday] = useState(62);
  const total = scores.reduce((a, b) => a + b, 0);

  const pendingIds = queue.filter((g) => g.status !== "GRADED").map((g) => g.id);

  const advance = (from: string) => {
    const next = pendingIds.find((id) => id !== from);
    if (next) setSelected(next);
    setScores([0, 0, 0, 0]);
    setComments("");
    return next;
  };

  const skip = () => {
    const next = advance(selected);
    toast.info(next ? `Skipped ${selected}` : "No other pending submissions", {
      description: next ? `Now grading ${next} — the skipped item stays in the queue.` : undefined,
    });
  };

  const saveAndNext = () => {
    if (comments.trim().length < 5) {
      toast.error("Examiner comments are required", { description: "Candidates must see a justification for the marks." });
      return;
    }
    setQueue((q) => q.map((g) => (g.id === selected ? { ...g, status: "GRADED" } : g)));
    setGradedToday((n) => n + 1);
    toast.success(`${selected} graded ${total}/10`, {
      description: `Saved at ${nowStamp()} · rubric breakdown and comments written to the audit trail`,
    });
    advance(selected);
  };


  return (
    <>
      <PageHeader
        eyebrow="Examiner"
        title="Grading queue"
        description="Candidate identity is masked. Every mark, change and comment is written to the audit trail with your examiner ID and a reason."
        actions={<Tag tone="warning">{pendingIds.length} pending</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Pending" value={pendingIds.length} tone="warning" />
        <Stat label="Hybrid code reviews" value={9} tone="primary" />
        <Stat label="Graded today" value={gradedToday} tone="success" />
        <Stat label="Disputes" value={2} tone="danger" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Queue">
          <DataTable columns={["Submission", "Question", "Max", "Status"]}>
            {queue.map((g) => (
              <tr
                key={g.id}
                onClick={() => setSelected(g.id)}
                className={cn("cursor-pointer", selected === g.id && "bg-primary/8")}
              >
                <Td>
                  <p className="label-mono">{g.id}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{g.candidate}</p>
                </Td>
                <Td className="text-xs">{g.question}</Td>
                <Td className="font-mono tabular-nums">{g.max}</Td>
                <Td>
                  <Tag tone={statusTone(g.status)}>{g.status.replaceAll("_", " ")}</Tag>
                </Td>
              </tr>
            ))}
          </DataTable>
        </Panel>

        <div className="space-y-4">
          <Panel title={`Answer · ${selected}`} subtitle="Anonymous · Q-90402 essay · 10 marks">
            <p className="max-h-56 overflow-y-auto rounded-lg border border-border bg-surface/60 p-4 text-sm leading-relaxed text-muted-foreground">
              A deadlock occurs when two processes each hold one resource and wait for the other,
              satisfying mutual exclusion, hold-and-wait, no preemption and circular wait. Prevention
              can order resource acquisition globally so a cycle cannot form; this is simple but
              reduces concurrency and requires knowing all resources up front. Detection instead
              builds a wait-for graph periodically and aborts a victim process, which preserves
              throughput but wastes work already done and needs a rollback strategy…
            </p>
          </Panel>

          <Panel title="Rubric scoring" subtitle="BR-031 manual grading gate applies">
            <div className="space-y-3">
              {RUBRIC.map((r, i) => (
                <div key={r.c} className="flex items-center gap-3">
                  <span className="flex-1 text-sm">{r.c}</span>
                  <span className="label-mono">/{r.w}</span>
                  <Input
                    type="number"
                    min={0}
                    max={r.w}
                    value={scores[i]}
                    onChange={(e) =>
                      setScores((s) => s.map((v, j) => (j === i ? Number(e.target.value) : v)))
                    }
                    className="h-9 w-16 text-center font-mono"
                  />
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="text-sm font-medium">Awarded</span>
                <span className="font-mono text-lg tabular-nums text-primary">{total} / 10</span>
              </div>
              <div className="space-y-2">
                <Label htmlFor="comments">Examiner comments (visible to candidate)</Label>
                <Textarea
                  id="comments"
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Feedback and justification for marks…"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" className="flex-1" onClick={skip}>
                  Skip
                </Button>
                <Button className="flex-1" onClick={saveAndNext}>
                  Save &amp; next
                </Button>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
