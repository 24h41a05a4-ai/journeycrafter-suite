import { Input } from "@/components/ui/input";
import { AnswerNote, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function FillBlankQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<string[]> & { question: Question }) {
  const count = question.blanks ?? 1;
  const answers = value ?? [];

  return (
    <div className="space-y-3">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="label-mono w-16">Blank {i + 1}</span>
          <Input
            value={answers[i] ?? ""}
            readOnly={readOnly}
            onChange={(e) => {
              const next = [...answers];
              next[i] = e.target.value;
              onChange(next);
            }}
            placeholder="Type your answer"
            className="max-w-sm"
          />
        </div>
      ))}
      <AnswerNote>Auto-graded against accepted answer variants (case and whitespace insensitive)</AnswerNote>
    </div>
  );
}
