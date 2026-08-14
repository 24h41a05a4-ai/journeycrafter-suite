import { OptionRow, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function OutputPredictionQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<number | null> & { question: Question }) {
  const [prose, ...codeLines] = question.stem.split("\n\n");
  const code = codeLines.join("\n\n");

  return (
    <div className="space-y-3">
      <p className="text-sm">{prose}</p>
      {code ? (
        <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs leading-relaxed">
          {code}
        </pre>
      ) : null}
      <div className="space-y-2">
        {(question.options ?? []).map((o, i) => (
          <OptionRow
            key={o}
            index={i}
            label={o}
            selected={value === i}
            disabled={readOnly}
            onClick={() => onChange(i)}
          />
        ))}
      </div>
    </div>
  );
}
