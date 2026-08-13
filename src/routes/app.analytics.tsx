import { createFileRoute } from "@tanstack/react-router";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DataTable, PageHeader, Panel, Stat, Tag, Td } from "@/components/ztap/primitives";

export const Route = createFileRoute("/app/analytics")({
  head: () => ({
    meta: [
      { title: "Exam analytics — ZTAP" },
      {
        name: "description",
        content: "Score distribution, item difficulty, integrity trends and per-question timing analytics.",
      },
      { property: "og:title", content: "Exam analytics — ZTAP" },
      { property: "og:description", content: "Score, difficulty and integrity analytics for examinations." },
    ],
  }),
  component: Analytics,
});

const DIST = [
  { band: "0-20", n: 4 },
  { band: "21-40", n: 12 },
  { band: "41-60", n: 38 },
  { band: "61-80", n: 51 },
  { band: "81-100", n: 21 },
];

const FLAGS = [
  { d: "Mon", flags: 12 },
  { d: "Tue", flags: 9 },
  { d: "Wed", flags: 18 },
  { d: "Thu", flags: 11 },
  { d: "Fri", flags: 6 },
];

function Analytics() {
  return (
    <>
      <PageHeader
        eyebrow="Analytics"
        title="Exam & integrity analytics"
        description="Aggregated, de-identified statistics. Individual candidate data is only accessible to roles that own the record."
        actions={<Tag tone="primary">EX-4109 · 126 candidates</Tag>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat label="Mean score" value="68.4" tone="primary" />
        <Stat label="Median" value="71" />
        <Stat label="Pass rate" value="83%" tone="success" />
        <Stat label="Flag rate" value="8.7%" tone="warning" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Score distribution">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DIST}>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="band" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="n" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Proctoring flags per day">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={FLAGS}>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="d" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="flags" stroke="var(--color-chart-4)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      <Panel title="Item analysis" subtitle="Discrimination index and timing per question">
        <DataTable columns={["Item", "Type", "Facility", "Discrimination", "Avg time", "Verdict"]}>
          {[
            ["Q-90211", "MCQ_SINGLE", "0.91", "0.18", "38 s", "Too easy"],
            ["Q-90244", "MCQ_MULTI", "0.54", "0.41", "72 s", "Good"],
            ["Q-90317", "TEXT_SHORT", "0.62", "0.36", "3m 10s", "Good"],
            ["Q-90402", "TEXT_ESSAY", "0.44", "0.52", "12m 41s", "Good"],
            ["Q-90455", "CODING", "0.21", "0.29", "26m 05s", "Very hard"],
          ].map((r) => (
            <tr key={r[0] as string}>
              <Td className="label-mono">{r[0]}</Td>
              <Td className="font-mono text-xs">{r[1]}</Td>
              <Td className="font-mono tabular-nums">{r[2]}</Td>
              <Td className="font-mono tabular-nums">{r[3]}</Td>
              <Td className="font-mono text-xs">{r[4]}</Td>
              <Td>
                <Tag tone={r[5] === "Good" ? "success" : "warning"}>{r[5]}</Tag>
              </Td>
            </tr>
          ))}
        </DataTable>
      </Panel>
    </>
  );
}
