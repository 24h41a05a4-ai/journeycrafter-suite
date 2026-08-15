import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { nowStamp } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/lib/auth";
import { INCIDENTS } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app/incidents")({
  head: () => ({
    meta: [
      { title: "Incident review — ZTAP" },
      {
        name: "description",
        content: "Review AI proctoring incidents with evidence, confidence scores and human adjudication outcomes.",
      },
      { property: "og:title", content: "Incident review — ZTAP" },
      { property: "og:description", content: "Adjudicate proctoring incidents with evidence and audit trail." },
    ],
  }),
  component: Incidents,
});

function Incidents() {
  const { user } = useAuth();
  const controller = user?.role === "ADMIN";
  const [cases, setCases] = useState(INCIDENTS.map((i) => ({ ...i, note: "" })));
  const [sel, setSel] = useState(INCIDENTS[0]!.id);
  const [note, setNote] = useState("");
  const incident = cases.find((i) => i.id === sel) ?? cases[0]!;

  const decide = (status: string, label: string, tone: "success" | "warning" | "danger") => {
    if (note.trim().length < 8) {
      toast.error("A written reason is mandatory", { description: "Enter at least 8 characters — decisions are audited." });
      return;
    }
    setCases((list) => list.map((c) => (c.id === incident.id ? { ...c, status, note: note.trim() } : c)));
    const notify = tone === "danger" ? toast.warning : tone === "warning" ? toast.info : toast.success;
    notify(`${incident.id} · ${label}`, {
      description: `Recorded by ${user?.name ?? "reviewer"} at ${nowStamp()} · appended to the audit chain`,
    });
    setNote("");
  };

  const open = cases.filter((c) => c.status !== "DISMISSED" && c.status !== "VOIDED").length;


  return (
    <>
      <PageHeader
        eyebrow={controller ? "Examination Controller" : "Proctor"}
        title={controller ? "Malpractice cases" : "Incident review"}
        description={
          controller
            ? "Only the controller may void an attempt or record a disciplinary outcome. Decisions require a written reason."
            : "Every AI flag needs a human verdict: dismiss, warn, or escalate to the Examination Controller."
        }
        actions={<Tag tone="danger">1 critical</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Open cases" value={open} tone="warning" />
        <Stat label="Critical" value={cases.filter((c) => c.severity === "CRITICAL").length} tone="danger" />
        <Stat label="Dismissed" value={cases.filter((c) => c.status === "DISMISSED").length} tone="success" />
        <Stat label="Escalated" value={cases.filter((c) => c.status === "ESCALATED").length} tone="danger" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
        <Panel title="Incidents">
          <DataTable columns={["Ref", "Candidate", "Signal", "Severity", "Status"]}>
            {cases.map((i) => (
              <tr
                key={i.id}
                onClick={() => setSel(i.id)}
                className={cn("cursor-pointer", sel === i.id && "bg-primary/8")}
              >
                <Td className="label-mono">{i.id}</Td>
                <Td className="text-xs">{i.candidate}</Td>
                <Td className="text-xs">{i.signal}</Td>
                <Td>
                  <Tag tone={statusTone(i.severity)}>{i.severity}</Tag>
                </Td>
                <Td>
                  <Tag tone={statusTone(i.status)}>{i.status.replaceAll("_", " ")}</Tag>
                </Td>
              </tr>
            ))}
          </DataTable>
        </Panel>

        <div className="space-y-4">
          <Panel title={`Evidence · ${incident.id}`} subtitle={incident.signal}>
            <div className="grid grid-cols-2 gap-3">
              {["Frame 14:22:09", "Frame 14:22:11", "Audio 8s clip", "Event context"].map((e) => (
                <div key={e} className="grid aspect-video place-items-center rounded-lg border border-border bg-surface text-xs text-muted-foreground">
                  {e}
                </div>
              ))}
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {[
                ["Exam", incident.exam],
                ["Detected at", incident.at],
                ["Model confidence", `${(incident.confidence * 100).toFixed(0)}%`],
                ["Candidate", incident.candidate],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label-mono">{k}</dt>
                  <dd className="mt-1 font-mono text-xs">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel title="Adjudication">
            <Textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Reason for decision (mandatory, audited)…"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={() => decide("DISMISSED", "dismissed as false positive", "success")}>
                Dismiss — false positive
              </Button>
              <Button size="sm" variant="secondary" onClick={() => decide("WARNED", "candidate warned", "warning")}>
                Warn candidate
              </Button>
              {controller ? (
                <>
                  <Button size="sm" variant="destructive" onClick={() => decide("VOIDED", "attempt voided", "danger")}>
                    Void attempt
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => decide("DISCIPLINARY", "disciplinary outcome recorded", "danger")}>
                    Record disciplinary outcome
                  </Button>
                </>
              ) : (
                <Button size="sm" variant="destructive" onClick={() => decide("ESCALATED", "escalated to controller", "danger")}>
                  Escalate to controller
                </Button>
              )}
            </div>
            {incident.note ? (
              <p className="mt-3 rounded-lg border border-border bg-surface/60 p-3 text-xs text-muted-foreground">
                Last recorded reason: {incident.note}
              </p>
            ) : null}
          </Panel>
        </div>
      </div>
    </>
  );
}
