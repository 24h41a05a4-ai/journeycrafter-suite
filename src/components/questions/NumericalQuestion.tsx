import { Input } from "@/components/ui/input";
import { AnswerNote, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function NumericalQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<string> & { question: Question }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Input
          type="number"
          step="any"
          inputMode="decimal"
          readOnly={readOnly}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0.00"
          className="max-w-[200px] font-mono"
        />
        {question.unit ? <span className="label-mono">{question.unit}</span> : null}
      </div>
      <AnswerNote>Numeric input · tolerance ±0.01 · auto-graded</AnswerNote>
    </div>
  );
}
