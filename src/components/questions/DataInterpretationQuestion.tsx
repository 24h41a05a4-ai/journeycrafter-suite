import { Textarea } from "@/components/ui/textarea";
import { AnswerNote, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function DataInterpretationQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<string> & { question: Question }) {
  const t = question.table;
  return (
    <div className="space-y-3">
      {t ? (
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-surface">
              <tr>
                {t.columns.map((c) => (
                  <th key={c} className="label-mono px-4 py-2.5 text-left">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {t.rows.map((r) => (
                <tr key={r.join("-")}>
                  {r.map((cell, i) => (
                    <td key={i} className="px-4 py-2.5 font-mono text-xs tabular-nums">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      <Textarea
        rows={5}
        readOnly={readOnly}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="State your interpretation with the supporting numbers."
      />
      <AnswerNote>Hybrid grading · numeric claims auto-checked, reasoning reviewed by the examiner</AnswerNote>
    </div>
  );
}
