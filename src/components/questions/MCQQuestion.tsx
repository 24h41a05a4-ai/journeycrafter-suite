import { OptionRow, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function MCQQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<number | null> & { question: Question }) {
  return (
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
  );
}
