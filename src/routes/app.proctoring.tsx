import { createFileRoute } from "@tanstack/react-router";
import { Lock, MessageSquare, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LIVE_CANDIDATES, INCIDENTS } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, RiskBar, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";
import { cn } from "@/lib/utils";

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

function Proctoring() {
  return (
    <>
      <PageHeader
        eyebrow="Proctor · EX-4380 Operating Systems"
        title="Live monitoring wall"
        description="AI signals are advisory. A human decision is required before any session is locked or an attempt is voided."
        actions={<Tag tone="warning">126 candidates live</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Live" value={126} tone="primary" />
        <Stat label="Open flags" value={11} tone="danger" />
        <Stat label="Locked" value={1} tone="warning" />
        <Stat label="Submitted" value={38} tone="success" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {LIVE_CANDIDATES.map((c) => (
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
                <p className="label-mono mt-1">{c.id}</p>
              </div>
              <RiskBar value={c.risk} />
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="flex-1">
                  <MessageSquare className="size-3.5" /> Warn
                </Button>
                <Button size="sm" variant="destructive" className="flex-1">
                  <Lock className="size-3.5" /> Lock
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Panel title="Live signal stream" subtitle="AI proctoring events, newest first">
        <DataTable columns={["Time", "Candidate", "Signal", "Confidence", "Severity"]}>
          {INCIDENTS.map((i) => (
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
