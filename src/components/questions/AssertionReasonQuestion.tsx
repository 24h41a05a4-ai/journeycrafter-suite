import { OptionRow, Passage, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function AssertionReasonQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<number | null> & { question: Question }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Passage title="Assertion (A)">{question.assertion}</Passage>
        <Passage title="Reason (R)">{question.reason}</Passage>
      </div>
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
