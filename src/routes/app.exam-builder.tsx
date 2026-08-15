import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { nowStamp, refId } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { LANGUAGES } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, Tag, Td } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/exam-builder")({
  head: () => ({
    meta: [
      { title: "Exam builder — ZTAP" },
      {
        name: "description",
        content:
          "Compose exams from the question bank: sections, per-question timers, difficulty-bucketed coding pools and shuffling policy.",
      },
      { property: "og:title", content: "Exam builder — ZTAP" },
      { property: "og:description", content: "Compose secure exams with shuffling and timing policy." },
    ],
  }),
  component: ExamBuilder,
});

function ExamBuilder() {
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [perDifficulty, setPerDifficulty] = useState(true);
  const [fixedForAll, setFixedForAll] = useState(false);
  const [perQuestionTimers, setPerQuestionTimers] = useState(true);
  const [meta, setMeta] = useState({
    title: "Data Structures & Algorithms — Mid Term",
    code: "CS204",
    duration: 120,
    marks: 100,
  });
  const [langs, setLangs] = useState<Record<string, boolean>>(
    Object.fromEntries(LANGUAGES.map((l) => [l.name, l.enabled])),
  );
  const [submitted, setSubmitted] = useState<string | null>(null);

  const submitForApproval = () => {
    if (fixedForAll && shuffleQuestions) {
      toast.error("Resolve the randomisation conflict first", {
        description: "A fixed paper cannot also be shuffled per student.",
      });
      return;
    }
    if (meta.title.trim().length < 5 || !meta.code.trim()) {
      toast.error("Title and course code are required");
      return;
    }
    if (!Object.values(langs).some(Boolean)) {
      toast.error("Enable at least one language for the programming section");
      return;
    }
    const ref = refId("APR");
    setSubmitted(ref);
    toast.success(`${ref} sent to the Examination Controller`, {
      description: `${meta.code} · ${meta.marks} marks · ${meta.duration} min · sealed until approval (${nowStamp()})`,
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Faculty · exam composition"
        title="Exam builder"
        description="Draft EX-4411 · Data Structures & Algorithms Mid Term. Submitting sends the paper to the Examination Controller for approval; it stays sealed until then."
        actions={
          <div className="flex items-center gap-3">
            {submitted ? <Tag tone="success">{submitted} pending approval</Tag> : null}
            <Button size="sm" onClick={submitForApproval}>
              <Send className="size-4" /> Submit for approval
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Panel title="Paper metadata">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Exam title</Label>
              <Input id="title" value={meta.title} onChange={(e) => setMeta((m) => ({ ...m, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Course code</Label>
              <Input id="code" value={meta.code} onChange={(e) => setMeta((m) => ({ ...m, code: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dur">Exam duration (min)</Label>
              <Input id="dur" type="number" value={meta.duration} onChange={(e) => setMeta((m) => ({ ...m, duration: Number(e.target.value) }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="marks">Total marks</Label>
              <Input id="marks" type="number" value={meta.marks} onChange={(e) => setMeta((m) => ({ ...m, marks: Number(e.target.value) }))} />
            </div>
          </div>
        </Panel>

        <Panel title="Randomisation & timing policy" subtitle="BR-008 / ADD-01 §A.4–A.5">
          <div className="space-y-4">
            {[
              ["Shuffle question order per student", shuffleQuestions, setShuffleQuestions],
              ["Shuffle MCQ options per student", shuffleOptions, setShuffleOptions],
              ["Coding: one item per difficulty bucket", perDifficulty, setPerDifficulty],
              ["Fixed identical paper for all students", fixedForAll, setFixedForAll],
              ["Enable per-question time limits", perQuestionTimers, setPerQuestionTimers],
            ].map(([label, value, setter]) => (
              <label key={label as string} className="flex items-start justify-between gap-4 text-sm">
                <span className="pr-2">{label as string}</span>
                <Switch
                  checked={value as boolean}
                  onCheckedChange={(v) => (setter as (b: boolean) => void)(Boolean(v))}
                />
              </label>
            ))}
            {fixedForAll && shuffleQuestions ? (
              <p className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-xs text-warning">
                Conflict: a fixed paper cannot also be shuffled per student. The controller must
                approve which policy wins before publication.
              </p>
            ) : null}
          </div>
        </Panel>
      </div>

      <Panel title="Sections" subtitle="Mix question types freely per section">
        <DataTable columns={["Section", "Type mix", "Items", "Pool", "Per-question limit", "Marks"]}>
          {[
            ["A — Fundamentals", "MCQ single", "24 of 96", "Random per student", "90 s", 24],
            ["B — Concepts", "Short text + essay", "12 of 40", "Random per student", "5–15 min", 46],
            ["C — Programming", "Coding", "6 of 30", "1 per difficulty bucket", "20–30 min", 30],
          ].map((r) => (
            <tr key={r[0] as string}>
              <Td>{r[0]}</Td>
              <Td className="font-mono text-xs">{r[1]}</Td>
              <Td className="font-mono tabular-nums">{r[2]}</Td>
              <Td>
                <Tag tone="primary">{r[3]}</Tag>
              </Td>
              <Td className="font-mono text-xs">{r[4]}</Td>
              <Td className="font-mono tabular-nums">{r[5]}</Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Panel title="Allowed languages for section C" subtitle="Click a language to allow or disallow it">
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <button
              key={l.name}
              type="button"
              onClick={() => {
                setLangs((s) => ({ ...s, [l.name]: !s[l.name] }));
                toast.info(`${l.name} ${langs[l.name] ? "removed from" : "allowed for"} section C`);
              }}
            >
              <Tag tone={langs[l.name] ? "success" : "neutral"}>
                {l.name} {l.version}
              </Tag>
            </button>
          ))}
        </div>
      </Panel>
    </>
  );
}
