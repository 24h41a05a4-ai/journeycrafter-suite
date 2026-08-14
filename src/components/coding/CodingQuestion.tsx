import { useState } from "react";
import { cn } from "@/lib/utils";
import { QuestionTab } from "./QuestionTab";
import { IDETab } from "./IDETab";
import { TestCasePanel } from "./TestCasePanel";
import { SubmissionHistory } from "./SubmissionHistory";
import type { RunResult } from "@/lib/code-runner";
import type { Question, Submission } from "@/lib/exam-questions";

export type CodingAnswer = {
  code: string;
  language: string;
  submissions: Submission[];
};

const TABS = ["QUESTION", "IDE", "TEST CASES", "SUBMISSIONS"] as const;

export function CodingQuestion({
  question,
  value,
  onChange,
  sessionId,
  candidateId,
}: {
  question: Question;
  value: CodingAnswer;
  onChange: (next: CodingAnswer) => void;
  sessionId: string;
  candidateId: string;
}) {
  const meta = question.coding!;
  const [tab, setTab] = useState<(typeof TABS)[number]>("QUESTION");
  const [result, setResult] = useState<RunResult | null>(null);

  const language = value.language || meta.allowedLanguages[0]!;
  const code = value.code || meta.starterCode[language] || "";

  return (
    <div className="space-y-5">
      <div className="flex w-full gap-1 rounded-xl border border-border bg-surface p-1">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "flex-1 rounded-lg px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors",
              tab === t
                ? "bg-primary text-primary-foreground shadow-[var(--shadow-glow)]"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "QUESTION" ? (
        <QuestionTab meta={meta} topic={question.topic} difficulty={question.difficulty} />
      ) : null}

      {tab === "IDE" ? (
        <IDETab
          meta={meta}
          questionId={question.id}
          marks={question.marks}
          sessionId={sessionId}
          candidateId={candidateId}
          code={code}
          language={language}
          result={result}
          onResult={setResult}
          onCode={(next) => onChange({ ...value, code: next, language })}
          onLanguage={(next) => onChange({ ...value, language: next })}
          onSubmission={(s) => onChange({ ...value, code, language, submissions: [s, ...(value.submissions ?? [])] })}
        />
      ) : null}

      {tab === "TEST CASES" ? <TestCasePanel cases={meta.testCases} result={result} /> : null}

      {tab === "SUBMISSIONS" ? <SubmissionHistory submissions={value.submissions ?? []} /> : null}
    </div>
  );
}
