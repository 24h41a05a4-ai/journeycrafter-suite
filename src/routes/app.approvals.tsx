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
  return (
    <>
      <PageHeader
        eyebrow="Examination Controller"
        title="Approval inbox"
        description="Dual control: nothing is published without your signed approval and a recorded reason. Approvals are irreversible once results are released."
        actions={<Tag tone="warning">3 pending</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Pending" value={3} tone="warning" />
        <Stat label="Approved this week" value={11} tone="success" />
        <Stat label="Rejected" value={1} tone="danger" />
      </div>

      <Panel title="Requests">
        <DataTable columns={["Ref", "Subject", "Type", "Raised by", "State", ""]}>
          {APPROVALS.map((a) => (
            <tr key={a.id}>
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
                    <Button size="sm">Approve</Button>
                    <Button size="sm" variant="ghost" className="text-destructive">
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
        <Textarea rows={3} placeholder="Reason for approval or rejection…" />
        <div className="mt-4 flex gap-2">
          <Button>Sign & approve selected</Button>
          <Button variant="secondary">Request changes</Button>
        </div>
      </Panel>
    </>
  );
}
