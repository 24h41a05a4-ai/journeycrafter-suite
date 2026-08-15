import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { QUESTION_BANK, LANGUAGES } from "@/lib/mock-data";
import { refId } from "@/lib/actions";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/questions")({
  head: () => ({
    meta: [
      { title: "Question bank — ZTAP" },
      {
        name: "description",
        content: "Versioned, sealed question bank covering MCQ, short text, essay and coding questions with test cases.",
      },
      { property: "og:title", content: "Question bank — ZTAP" },
      { property: "og:description", content: "Versioned multi-format question bank with grading models." },
    ],
  }),
  component: QuestionBank,
});

const FILTERS = ["ALL", "MCQ_SINGLE", "MCQ_MULTI", "TEXT_SHORT", "TEXT_ESSAY", "CODING"] as const;

function QuestionBank() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL");
  const [q, setQ] = useState("");

  const rows = QUESTION_BANK.filter(
    (row) =>
      (filter === "ALL" || row.type === filter) &&
      (q === "" || `${row.id} ${row.stem} ${row.topic}`.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <>
      <PageHeader
        eyebrow="Faculty · question author"
        title="Question bank"
        description="Every question is versioned and encrypted at rest. Items are released to a paper only at exam start; authors cannot view live candidate responses."
        actions={
          <Button size="sm">
            <Plus className="size-4" /> New question
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Total items" value={218} tone="primary" />
        <Stat label="Coding items" value={34} />
        <Stat label="Awaiting review" value={6} tone="warning" />
        <Stat label="Retired versions" value={57} />
      </div>

      <Panel
        title="Items"
        actions={
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search stem, topic, ID"
              className="h-9 w-56 pl-8"
            />
          </div>
        }
      >
        <div className="mb-4 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-md border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide",
                filter === f ? "border-primary bg-primary/12 text-primary" : "border-border text-muted-foreground",
              )}
            >
              {f.replaceAll("_", " ")}
            </button>
          ))}
        </div>
        <DataTable columns={["ID", "Stem", "Type", "Topic / Bloom", "Marks", "Grading", "v", "Status"]}>
          {rows.map((row) => (
            <tr key={row.id}>
              <Td className="label-mono">{row.id}</Td>
              <Td className="max-w-xs truncate">{row.stem}</Td>
              <Td className="font-mono text-xs">{row.type}</Td>
              <Td>
                <p className="text-sm">{row.topic}</p>
                <p className="label-mono mt-1">{row.bloom}</p>
              </Td>
              <Td className="font-mono tabular-nums">{row.marks}</Td>
              <Td className="font-mono text-xs">{row.grading}</Td>
              <Td className="font-mono tabular-nums">{row.version}</Td>
              <Td>
                <Tag tone={statusTone(row.status)}>{row.status}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Coding item — Q-90455" subtitle="LRU cache · 15 marks · auto-graded">
          <div className="space-y-3 text-sm">
            <div>
              <p className="label-mono">Limits</p>
              <p className="mt-1 font-mono text-xs">2000 ms · 256 MB · no network egress</p>
            </div>
            <div>
              <p className="label-mono">Test cases</p>
              <ul className="mt-2 space-y-1.5 font-mono text-xs">
                <li className="flex justify-between">
                  <span>#1 sample (visible)</span> <span className="text-muted-foreground">weight 0</span>
                </li>
                <li className="flex justify-between">
                  <span>#2 sample (visible)</span> <span className="text-muted-foreground">weight 0</span>
                </li>
                <li className="flex justify-between">
                  <span>#3–#10 hidden</span> <span className="text-muted-foreground">weight 1.875 each</span>
                </li>
              </ul>
            </div>
            <p className="text-xs text-muted-foreground">
              Hidden cases are never sent to the browser; they run only inside the isolated Code
              Execution Service.
            </p>
          </div>
        </Panel>

        <Panel title="Language matrix" subtitle="Enable per exam">
          <DataTable columns={["Language", "Version", "Time", "Memory", "State"]}>
            {LANGUAGES.map((l) => (
              <tr key={l.name}>
                <Td>{l.name}</Td>
                <Td className="font-mono text-xs">{l.version}</Td>
                <Td className="font-mono text-xs">{l.time} ms</Td>
                <Td className="font-mono text-xs">{l.mem} MB</Td>
                <Td>
                  <Tag tone={l.enabled ? "success" : "neutral"}>{l.enabled ? "enabled" : "disabled"}</Tag>
                </Td>
              </tr>
            ))}
          </DataTable>
        </Panel>
      </div>
    </>
  );
}
