import { AnswerNote, type AnswerProps } from "./shared";
import type { Question } from "@/lib/exam-questions";
import { cn } from "@/lib/utils";

export function MatchingQuestion({
  question,
  value,
  onChange,
  readOnly,
}: AnswerProps<Record<string, string>> & { question: Question }) {
  const left = question.pairsLeft ?? [];
  const right = question.pairsRight ?? [];
  const pairs = value ?? {};

  return (
    <div className="space-y-3">
      {left.map((l, i) => (
        <div
          key={l}
          className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-full border border-input font-mono text-xs text-muted-foreground">
            {i + 1}
          </span>
          <span className="min-w-40 flex-1 text-sm">{l}</span>
          <div className="flex flex-wrap gap-1.5">
            {right.map((r) => (
              <button
                key={r}
                type="button"
                disabled={readOnly}
                onClick={() => onChange({ ...pairs, [l]: r })}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
                  pairs[l] === r
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:border-primary/50",
                )}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      ))}
      <AnswerNote>
        {Object.keys(pairs).length}/{left.length} matched · auto-graded per correct pair
      </AnswerNote>
    </div>
  );
}
