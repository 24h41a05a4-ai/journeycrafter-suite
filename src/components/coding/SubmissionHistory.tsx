import type { Submission } from "@/lib/exam-questions";
import { Tag, statusTone } from "@/components/ztap/primitives";

export function SubmissionHistory({ submissions }: { submissions: Submission[] }) {
  if (!submissions.length) {
    return <p className="label-mono">No submissions yet for this question.</p>;
  }

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-surface">
            <tr>
              {["Submission", "Language", "Time", "Tests", "Exec", "Memory", "Status"].map((h) => (
                <th key={h} className="label-mono px-4 py-2.5 text-left">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {submissions.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-2.5 font-mono text-xs">{s.id}</td>
                <td className="px-4 py-2.5">{s.language}</td>
                <td className="px-4 py-2.5 font-mono text-xs">{s.at}</td>
                <td className="px-4 py-2.5 font-mono text-xs tabular-nums">
                  {s.passed}/{s.total}
                </td>
                <td className="px-4 py-2.5 font-mono text-xs tabular-nums">{s.timeMs} ms</td>
                <td className="px-4 py-2.5 font-mono text-xs tabular-nums">{s.memoryMb} MB</td>
                <td className="px-4 py-2.5">
                  <Tag tone={statusTone(s.status === "ACCEPTED" ? "PASSED" : s.status)}>
                    {s.status.replaceAll("_", " ")}
                  </Tag>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="label-mono">Hidden test case inputs and expected outputs are never included in this history.</p>
    </div>
  );
}
