import { Textarea } from "@/components/ui/textarea";
import { AnswerNote, Passage, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";

export function CaseStudyQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<string[]> & { question: Question }) {
  const subs = question.subQuestions ?? [{ stem: question.stem }];
  const answers = value ?? [];

  return (
    <div className="space-y-4">
      {question.passage ? <Passage title="Scenario">{question.passage}</Passage> : null}
      {subs.map((sq, i) => (
        <div key={sq.stem} className="space-y-2">
          <p className="text-sm font-medium">
            {i + 1}. {sq.stem}
          </p>
          <Textarea
            rows={5}
            readOnly={readOnly}
            value={answers[i] ?? ""}
            onChange={(e) => {
              const next = [...answers];
              next[i] = e.target.value;
              onChange(next);
            }}
            placeholder="Your analysis…"
          />
        </div>
      ))}
      <AnswerNote>Manually graded · each sub-answer scored against its own rubric row</AnswerNote>
    </div>
  );
}
