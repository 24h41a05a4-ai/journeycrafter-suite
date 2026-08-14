import { CircleCheck, CircleX, EyeOff, Minus } from "lucide-react";
import type { RunResult } from "@/lib/code-runner";
import type { TestCase } from "@/lib/exam-questions";
import { cn } from "@/lib/utils";

export function TestCasePanel({ cases, result }: { cases: TestCase[]; result: RunResult | null }) {
  const byId = new Map(result?.cases.map((c) => [c.id, c]) ?? []);

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-surface">
            <tr>
              {["Test case", "Kind", "Weight", "Result", "Time"].map((h) => (
                <th key={h} className="label-mono px-4 py-2.5 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {cases.map((c) => {
              const r = byId.get(c.id);
              const status = r?.status ?? "—";
              return (
                <tr key={c.id}>
                  <td className="px-4 py-2.5">
                    <p className="text-sm">{c.label}</p>
                    {c.hidden ? (
                      <p className="label-mono mt-0.5 inline-flex items-center gap-1">
                        <EyeOff className="size-3" /> input and expected output withheld
                      </p>
                    ) : (
                      <p className="label-mono mt-0.5">
                        in: {c.input?.replace(/\n/g, " ⏎ ")} · out: {c.expected}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs">{c.type.replaceAll("_", " ")}</td>
                  <td className="px-4 py-2.5 font-mono text-xs tabular-nums">{c.weight}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 font-mono text-xs uppercase",
                        status === "PASS" && "text-success",
                        status === "FAIL" && "text-destructive",
                        (status === "SKIPPED" || status === "—") && "text-muted-foreground",
                      )}
                    >
                      {status === "PASS" ? (
                        <CircleCheck className="size-3.5" />
                      ) : status === "FAIL" ? (
                        <CircleX className="size-3.5" />
                      ) : (
                        <Minus className="size-3.5" />
                      )}
                      {status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs tabular-nums">{r ? `${r.timeMs} ms` : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="label-mono">
        Run executes public samples only. Hidden, edge, boundary, stress and limit tests run at submission and are
        never exposed to the candidate.
      </p>
    </div>
  );
}
