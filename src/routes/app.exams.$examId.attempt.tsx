import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Eye, Flag, Play, ShieldAlert, Timer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { EXAMS, LANGUAGES } from "@/lib/mock-data";
import { Panel, Tag } from "@/components/ztap/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/exams/$examId/attempt")({
  head: () => ({
    meta: [
      { title: "Secure exam session — ZTAP" },
      {
        name: "description",
        content:
          "Locked-down exam session with MCQ, free-text and coding questions, per-question timers and live proctoring status.",
      },
      { property: "og:title", content: "Secure exam session — ZTAP" },
      { property: "og:description", content: "Locked-down multi-format exam session with live proctoring." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Attempt,
});

type Q =
  | { n: number; type: "MCQ_SINGLE"; marks: number; limit: number; stem: string; options: string[] }
  | { n: number; type: "TEXT_ESSAY"; marks: number; limit: number; stem: string }
  | { n: number; type: "CODING"; marks: number; limit: number; stem: string };

const QUESTIONS: Q[] = [
  {
    n: 1,
    type: "MCQ_SINGLE",
    marks: 1,
    limit: 90,
    stem: "Which page-replacement policy is provably optimal but unimplementable in practice?",
    options: ["FIFO", "LRU", "Belady's OPT", "Clock"],
  },
  {
    n: 2,
    type: "TEXT_ESSAY",
    marks: 10,
    limit: 900,
    stem: "Explain how a deadlock can arise between two processes holding partial resources, and describe one prevention and one detection strategy with trade-offs.",
  },
  {
    n: 3,
    type: "CODING",
    marks: 15,
    limit: 1800,
    stem: "Given an array of process burst times and a quantum q, simulate round-robin scheduling and return the average waiting time.",
  },
];

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function Attempt() {
  const { examId } = Route.useParams();
  const exam = EXAMS.find((e) => e.id === examId) ?? EXAMS[0]!;
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const q = QUESTIONS[idx]!;
  const [examLeft, setExamLeft] = useState(exam.duration * 60 - 742);
  const [qLeft, setQLeft] = useState(q.limit);
  const [answer, setAnswer] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  const [lang, setLang] = useState("Python");
  const [ran, setRan] = useState(false);
  const [marked, setMarked] = useState<number[]>([]);

  useEffect(() => {
    const t = setInterval(() => {
      setExamLeft((v) => Math.max(0, v - 1));
      setQLeft((v) => Math.max(0, v - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setQLeft(q.limit);
    setRan(false);
  }, [q]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      <header className="flex flex-wrap items-center gap-3 border-b border-border bg-sidebar px-5 py-3">
        <div className="min-w-0 flex-1">
          <p className="label-mono">
            {exam.code} · {exam.id} · secure session SES-99120
          </p>
          <p className="truncate text-sm font-medium">{exam.title}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-success">
          <Eye className="size-3" /> Proctoring live
        </span>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5">
          <Timer className="size-4 text-primary" />
          <span className="font-mono text-sm tabular-nums">{fmt(examLeft)}</span>
          <span className="label-mono">exam</span>
        </div>
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg border px-3 py-1.5",
            qLeft < 60 ? "border-destructive/40 bg-destructive/10 text-destructive" : "border-border bg-card",
          )}
        >
          <span className="font-mono text-sm tabular-nums">{fmt(qLeft)}</span>
          <span className="label-mono">question</span>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-56 shrink-0 border-r border-border bg-sidebar p-4 md:block">
          <p className="label-mono">Question palette</p>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {Array.from({ length: 30 }, (_, i) => (
              <button
                key={i}
                onClick={() => setIdx(Math.min(i, QUESTIONS.length - 1))}
                className={cn(
                  "grid size-8 place-items-center rounded-md border font-mono text-xs",
                  i === idx
                    ? "border-primary bg-primary/15 text-primary"
                    : i < 3
                      ? "border-success/40 bg-success/10 text-success"
                      : "border-border text-muted-foreground",
                )}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="mt-5 space-y-2 text-xs text-muted-foreground">
            <p>
              <span className="mr-2 inline-block size-2 rounded-sm bg-success" />Answered
            </p>
            <p>
              <span className="mr-2 inline-block size-2 rounded-sm bg-primary" />Current
            </p>
            <p>
              <span className="mr-2 inline-block size-2 rounded-sm bg-muted" />Not visited
            </p>
          </div>
          <div className="mt-6 rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-warning">
            <ShieldAlert className="mb-1.5 size-4" />
            Leaving fullscreen raises a proctor flag.
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto p-5">
          <div className="mx-auto max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <Tag tone="primary">Question {q.n}</Tag>
              <Tag>{q.type.replaceAll("_", " ")}</Tag>
              <Tag>{q.marks} marks</Tag>
              <Tag tone="warning">Limit {Math.round(q.limit / 60)} min</Tag>
            </div>

            <p className="text-lg leading-relaxed">{q.stem}</p>

            {q.type === "MCQ_SINGLE" ? (
              <div className="space-y-2">
                {q.options.map((o, i) => (
                  <button
                    key={o}
                    onClick={() => setChoice(i)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors",
                      choice === i
                        ? "border-primary bg-primary/10"
                        : "border-border bg-card hover:border-primary/40",
                    )}
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full border border-border font-mono text-xs">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {o}
                  </button>
                ))}
              </div>
            ) : null}

            {q.type === "TEXT_ESSAY" ? (
              <div className="space-y-2">
                <Textarea
                  rows={12}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Write your answer. Auto-saved every 5 seconds."
                />
                <p className="label-mono">
                  {answer.trim() ? answer.trim().split(/\s+/).length : 0} words · manually graded
                  against rubric
                </p>
              </div>
            ) : null}

            {q.type === "CODING" ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label-mono">Language</span>
                  {LANGUAGES.filter((l) => l.enabled).map((l) => (
                    <button
                      key={l.name}
                      onClick={() => setLang(l.name)}
                      className={cn(
                        "rounded-md border px-2.5 py-1 font-mono text-xs",
                        lang === l.name
                          ? "border-primary bg-primary/12 text-primary"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      {l.name}
                    </button>
                  ))}
                </div>
                <Textarea
                  rows={12}
                  spellCheck={false}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="font-mono text-xs"
                  placeholder={`def avg_waiting_time(bursts, q):\n    # your solution\n    return 0`}
                />
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="secondary" onClick={() => setRan(true)}>
                    <Play className="size-4" /> Run sample tests
                  </Button>
                  <p className="label-mono">
                    Sandboxed · no network · 2000 ms / 256 MB limit
                  </p>
                </div>
                {ran ? (
                  <div className="rounded-lg border border-border bg-surface/60 p-4 font-mono text-xs">
                    <p className="text-success">sample #1 PASSED · 41 ms · 18 MB</p>
                    <p className="text-success">sample #2 PASSED · 38 ms · 18 MB</p>
                    <p className="mt-2 text-muted-foreground">
                      Hidden test cases run at submission and determine your score.
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-5">
              <Button
                variant="ghost"
                size="sm"
                className={cn(marked.includes(q.n) && "text-warning")}
                onClick={() => {
                  const on = !marked.includes(q.n);
                  setMarked((m) => (on ? [...m, q.n] : m.filter((n) => n !== q.n)));
                  toast.info(on ? `Question ${q.n} marked for review` : `Review flag cleared on question ${q.n}`);
                }}
              >
                <Flag className="size-4" /> {marked.includes(q.n) ? "Marked for review" : "Mark for review"}
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setIdx((i) => Math.max(0, i - 1))}
                  disabled={idx === 0}
                >
                  Previous
                </Button>
                {idx < QUESTIONS.length - 1 ? (
                  <Button onClick={() => setIdx((i) => i + 1)}>Save & next</Button>
                ) : (
                  <Button variant="destructive" onClick={() => navigate({ to: "/app/exams/$examId/submitted", params: { examId: exam.id } })}>
                    Submit exam
                  </Button>
                )}
              </div>
            </div>

            <p className="pb-6 text-center text-xs text-muted-foreground">
              Need to leave?{" "}
              <Link to="/logout" className="text-destructive hover:underline">
                Abandon attempt
              </Link>{" "}
              — this suspends the session and notifies the proctor.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
