import { AnswerNote, OptionRow, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function MultiSelectQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<number[]> & { question: Question }) {
  const selected = value ?? [];
  const toggle = (i: number) =>
    onChange(selected.includes(i) ? selected.filter((x) => x !== i) : [...selected, i].sort());

  return (
    <div className="space-y-2">
      {(question.options ?? []).map((o, i) => (
        <OptionRow
          key={o}
          index={i}
          label={o}
          multi
          selected={selected.includes(i)}
          disabled={readOnly}
          onClick={() => toggle(i)}
        />
      ))}
      <AnswerNote>
        {selected.length} selected · partial credit applies, incorrect selections reduce the score
      </AnswerNote>
    </div>
  );
}
