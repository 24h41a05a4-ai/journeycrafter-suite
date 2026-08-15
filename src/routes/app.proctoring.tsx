import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, MessageSquare, Unlock, Video } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { LIVE_CANDIDATES, INCIDENTS } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, RiskBar, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";
import { cn } from "@/lib/utils";
import { nowStamp } from "@/lib/actions";

export const Route = createFileRoute("/app/proctoring")({
  head: () => ({
    meta: [
      { title: "Live monitoring — ZTAP proctor" },
      {
        name: "description",
        content: "Live proctoring wall: candidate video tiles, AI risk scores, intervention and session lock controls.",
      },
      { property: "og:title", content: "Live monitoring — ZTAP proctor" },
      { property: "og:description", content: "Live candidate monitoring with AI risk scoring." },
    ],
  }),
  component: Proctoring,
});

type Candidate = (typeof LIVE_CANDIDATES)[number];
type Event = { at: string; candidate: string; signal: string; confidence: number; severity: string; id: string };

function Proctoring() {
  const [candidates, setCandidates] = useState<Candidate[]>(LIVE_CANDIDATES);
  const [events, setEvents] = useState<Event[]>(INCIDENTS as unknown as Event[]);

  const log = (candidate: Candidate, signal: string, severity: string) =>
    setEvents((e) => [
      { id: `${signal}-${candidate.id}-${e.length}`, at: nowStamp(), candidate: candidate.name, signal, confidence: 1, severity },
      ...e,
    ]);

  const warn = (c: Candidate) => {
    setCandidates((list) => list.map((x) => (x.id === c.id ? { ...x, flags: x.flags + 1, state: "WARNED" } : x)));
    log(c, "Proctor warning delivered to candidate", "MEDIUM");
    toast.info(`Warning sent to ${c.name}`, { description: "On-screen notice shown in the candidate's secure browser." });
  };

  const toggleLock = (c: Candidate) => {
    const locked = c.state === "LOCKED";
    setCandidates((list) =>
      list.map((x) => (x.id === c.id ? { ...x, state: locked ? "IN_PROGRESS" : "LOCKED" } : x)),
    );
    log(c, locked ? "Session unlocked by proctor" : "Session locked by proctor", locked ? "LOW" : "CRITICAL");
    toast[locked ? "success" : "warning"](
      `${c.name} ${locked ? "unlocked" : "locked"}`,
      { description: locked ? "Timer resumed where it stopped." : "Paper hidden and timer paused pending review." },
    );
  };

  const live = candidates.filter((c) => c.state !== "SUBMITTED").length;

  return (
    <>
      <PageHeader
        eyebrow="Proctor · EX-4380 Operating Systems"
        title="Live monitoring wall"
        description="AI signals are advisory. A human decision is required before any session is locked or an attempt is voided."
        actions={<Tag tone="warning">{live} candidates live</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Live" value={live} tone="primary" />
        <Stat label="Open flags" value={candidates.reduce((a, c) => a + c.flags, 0)} tone="danger" />
        <Stat label="Locked" value={candidates.filter((c) => c.state === "LOCKED").length} tone="warning" />
        <Stat label="Submitted" value={candidates.filter((c) => c.state === "SUBMITTED").length} tone="success" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {candidates.map((c) => (
          <div key={c.id} className="panel overflow-hidden">
            <div
              className={cn(
                "relative grid aspect-video place-items-center border-b border-border bg-surface",
                c.risk >= 70 && "ring-2 ring-destructive/60 ring-inset",
              )}
            >
              <Video className="size-7 text-muted-foreground/60" />
              <span className="absolute left-2 top-2">
                <Tag tone={statusTone(c.state)}>{c.state.replaceAll("_", " ")}</Tag>
              </span>
              <span className="absolute bottom-2 right-2 rounded bg-background/80 px-1.5 py-0.5 font-mono text-[10px]">
                {c.seat}
              </span>
            </div>
            <div className="space-y-3 p-4">
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="label-mono mt-1">
                  {c.id} · {c.flags} flag{c.flags === 1 ? "" : "s"}
                </p>
              </div>
              <RiskBar value={c.risk} />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="flex-1"
                  disabled={c.state === "SUBMITTED"}
                  onClick={() => warn(c)}
                >
                  <MessageSquare className="size-3.5" /> Warn
                </Button>
                <Button
                  size="sm"
                  variant={c.state === "LOCKED" ? "secondary" : "destructive"}
                  className="flex-1"
                  disabled={c.state === "SUBMITTED"}
                  onClick={() => toggleLock(c)}
                >
                  {c.state === "LOCKED" ? <Unlock className="size-3.5" /> : <Lock className="size-3.5" />}
                  {c.state === "LOCKED" ? "Unlock" : "Lock"}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Panel title="Live signal stream" subtitle="AI proctoring events and proctor actions, newest first">
        <DataTable columns={["Time", "Candidate", "Signal", "Confidence", "Severity"]}>
          {events.map((i) => (
            <tr key={i.id}>
              <Td className="font-mono text-xs">{i.at}</Td>
              <Td>{i.candidate}</Td>
              <Td>{i.signal}</Td>
              <Td className="font-mono tabular-nums">{(i.confidence * 100).toFixed(0)}%</Td>
              <Td>
                <Tag tone={statusTone(i.severity)}>{i.severity}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </>
  );
}
