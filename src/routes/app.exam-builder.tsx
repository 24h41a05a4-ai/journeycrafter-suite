import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send } from "lucide-react";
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

  return (
    <>
      <PageHeader
        eyebrow="Faculty · exam composition"
        title="Exam builder"
        description="Draft EX-4411 · Data Structures & Algorithms Mid Term. Submitting sends the paper to the Examination Controller for approval; it stays sealed until then."
        actions={
          <Button size="sm">
            <Send className="size-4" /> Submit for approval
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Panel title="Paper metadata">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Exam title</Label>
              <Input id="title" defaultValue="Data Structures & Algorithms — Mid Term" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Course code</Label>
              <Input id="code" defaultValue="CS204" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dur">Exam duration (min)</Label>
              <Input id="dur" type="number" defaultValue={120} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="marks">Total marks</Label>
              <Input id="marks" type="number" defaultValue={100} />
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

      <Panel title="Allowed languages for section C">
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((l) => (
            <Tag key={l.name} tone={l.enabled ? "success" : "neutral"}>
              {l.name} {l.version}
            </Tag>
          ))}
        </div>
      </Panel>
    </>
  );
}
