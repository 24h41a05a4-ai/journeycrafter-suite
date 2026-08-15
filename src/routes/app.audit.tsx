import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Download, ShieldCheck, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { downloadCsv } from "@/lib/actions";
import { Input } from "@/components/ui/input";
import { AUDIT_EVENTS } from "@/lib/mock-data";
import { DataTable, PageHeader, Panel, Stat, Tag, Td } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/audit")({
  head: () => ({
    meta: [
      { title: "Audit trail — ZTAP" },
      {
        name: "description",
        content: "Append-only, hash-chained audit trail of every privileged action, proctoring event and result change.",
      },
      { property: "og:title", content: "Audit trail — ZTAP" },
      { property: "og:description", content: "Append-only hash-chained record of every platform action." },
    ],
  }),
  component: Audit,
});

function Audit() {
  const [q, setQ] = useState("");
  const rows = AUDIT_EVENTS.filter((e) =>
    q === "" || `${e.actor} ${e.action} ${e.target}`.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <>
      <PageHeader
        eyebrow="Immutable record"
        title="Audit trail"
        description="Events are append-only and hash-chained; no role — including administrators — can edit or delete an entry. Auditors have read and export access only."
        actions={
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              downloadCsv("ztap-audit-evidence-pack.csv", [
                ["Seq", "Timestamp (IST)", "Actor", "Action", "Target", "Chain hash"],
                ...rows.map((e) => [e.seq, e.at, e.actor, e.action, e.target, e.hash]),
              ]);
              toast.success("Evidence pack exported", {
                description: `${rows.length} hash-chained events · read-only copy`,
              });
            }}
          >
            <Download className="size-4" /> Export evidence pack
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Chain head" value="#918,402" tone="primary" />
        <Stat label="Events / 24h" value="12,904" />
        <Stat label="Verification" value="Passed" tone="success" hint="Last run 2 min ago" />
        <Stat label="Retention" value="7 yrs" />
      </div>

      <Panel
        title="Events"
        actions={
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Filter actor, action, target"
              className="h-9 w-60 pl-8"
            />
          </div>
        }
      >
        <DataTable columns={["#", "Timestamp (IST)", "Actor", "Action", "Target", "Chain hash"]}>
          {rows.map((e) => (
            <tr key={e.seq}>
              <Td className="font-mono tabular-nums">{e.seq.toLocaleString()}</Td>
              <Td className="font-mono text-xs">{e.at}</Td>
              <Td className="font-mono text-xs">{e.actor}</Td>
              <Td>
                <Tag tone="primary">{e.action}</Tag>
              </Td>
              <Td className="font-mono text-xs">{e.target}</Td>
              <Td className="font-mono text-xs text-muted-foreground">{e.hash}</Td>
            </tr>
          ))}
        </DataTable>
      </Panel>

      <Panel title="Integrity verification">
        <div className="flex items-start gap-3 text-sm">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-success" />
          <p className="text-muted-foreground">
            Every entry stores the hash of its predecessor. Recomputing the chain from genesis to
            head <span className="font-mono">#918,402</span> matched the published anchor digest — no
            insertion, deletion or reordering has occurred.
          </p>
        </div>
      </Panel>
    </>
  );
}
