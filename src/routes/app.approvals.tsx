import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { APPROVALS } from "@/lib/mock-data";
import { nowStamp } from "@/lib/actions";
import { DataTable, PageHeader, Panel, Stat, Tag, Td, statusTone } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/approvals")({
  head: () => ({
    meta: [
      { title: "Approvals — ZTAP controller" },
      {
        name: "description",
        content: "Examination Controller approval inbox for exam publication, result release and disciplinary outcomes.",
      },
      { property: "og:title", content: "Approvals — ZTAP controller" },
      { property: "og:description", content: "Approve exam papers, results and disciplinary outcomes." },
    ],
  }),
  component: Approvals,
});

function Approvals() {
  const [rows, setRows] = useState(APPROVALS.map((a) => ({ ...a })));
  const [note, setNote] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [approvedWeek, setApprovedWeek] = useState(11);

  const pending = rows.filter((a) => a.state === "PENDING");

  const requireNote = () => {
    if (note.trim().length < 8) {
      toast.error("A decision note is mandatory", { description: "At least 8 characters — it is stored with your controller ID." });
      return false;
    }
    return true;
  };

  const decide = (ids: string[], state: string, label: string) => {
    if (ids.length === 0) {
      toast.error("Select at least one pending request");
      return;
    }
    if (!requireNote()) return;
    setRows((list) => list.map((a) => (ids.includes(a.id) ? { ...a, state } : a)));
    if (state === "APPROVED") setApprovedWeek((n) => n + ids.length);
    setPicked((p) => p.filter((id) => !ids.includes(id)));
    toast[state === "REJECTED" ? "warning" : "success"](`${ids.length} request${ids.length === 1 ? "" : "s"} ${label}`, {
      description: `${ids.join(", ")} · signed ${nowStamp()}`,
    });
    setNote("");
  };

  return (
    <>
      <PageHeader
        eyebrow="Examination Controller"
        title="Approval inbox"
        description="Dual control: nothing is published without your signed approval and a recorded reason. Approvals are irreversible once results are released."
        actions={<Tag tone="warning">{pending.length} pending</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Pending" value={pending.length} tone="warning" />
        <Stat label="Approved this week" value={approvedWeek} tone="success" />
        <Stat label="Rejected" value={rows.filter((a) => a.state === "REJECTED").length} tone="danger" />
      </div>

      <Panel title="Requests" subtitle={`${picked.length} selected for bulk decision`}>
        <DataTable columns={["", "Ref", "Subject", "Type", "Raised by", "State", ""]}>
          {rows.map((a) => (
            <tr key={a.id}>
              <Td>
                <Checkbox
                  checked={picked.includes(a.id)}
                  disabled={a.state !== "PENDING"}
                  onCheckedChange={(v) =>
                    setPicked((p) => (v ? [...p, a.id] : p.filter((id) => id !== a.id)))
                  }
                />
              </Td>
              <Td className="label-mono">{a.id}</Td>
              <Td>{a.subject}</Td>
              <Td className="font-mono text-xs">{a.kind}</Td>
              <Td className="font-mono text-xs">{a.raisedBy}</Td>
              <Td>
                <Tag tone={statusTone(a.state)}>{a.state}</Tag>
              </Td>
              <Td>
                {a.state === "PENDING" ? (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => decide([a.id], "APPROVED", "approved")}>
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive"
                      onClick={() => decide([a.id], "REJECTED", "rejected")}
                    >
                      Reject
                    </Button>
                  </div>
                ) : (
                  <span className="label-mono">closed</span>
                )}
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Panel title="Decision note" subtitle="Mandatory · stored with your controller ID in the audit trail">
        <Textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Reason for approval or rejection…"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={() => decide(picked, "APPROVED", "approved")}>Sign &amp; approve selected</Button>
          <Button variant="secondary" onClick={() => decide(picked, "CHANGES_REQUESTED", "returned for changes")}>
            Request changes
          </Button>
        </div>
      </Panel>
    </>
  );
}
