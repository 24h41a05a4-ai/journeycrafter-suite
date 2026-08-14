import { Tag } from "@/components/ztap/primitives";
import type { CodingMeta } from "@/lib/exam-questions";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <p className="label-mono">{title}</p>
      <div className="text-sm leading-relaxed text-foreground">{children}</div>
    </section>
  );
}

/** Read-only problem statement for coding, SQL and debugging questions. */
export function QuestionTab({ meta, topic, difficulty }: { meta: CodingMeta; topic: string; difficulty: string }) {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone="primary">{meta.kind}</Tag>
          <Tag>{topic}</Tag>
          <Tag tone={difficulty === "HARD" ? "danger" : difficulty === "MEDIUM" ? "warning" : "success"}>
            {difficulty}
          </Tag>
          <Tag>Time limit {meta.timeLimitMs} ms</Tag>
          <Tag>Memory limit {meta.memoryLimitMb} MB</Tag>
        </div>
        <h3 className="text-xl font-semibold">{meta.title}</h3>
        <p className="text-sm leading-relaxed text-foreground">{meta.statement}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Block title="Input format">
          <pre className="whitespace-pre-wrap font-mono text-xs">{meta.inputFormat}</pre>
        </Block>
        <Block title="Output format">
          <pre className="whitespace-pre-wrap font-mono text-xs">{meta.outputFormat}</pre>
        </Block>
      </div>

      <Block title="Constraints">
        <ul className="space-y-1 font-mono text-xs">
          {meta.constraints.map((c) => (
            <li key={c}>• {c}</li>
          ))}
        </ul>
      </Block>

      {meta.buggyCode ? (
        <Block title="Buggy code">
          <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs">
            {meta.buggyCode}
          </pre>
          {meta.expectedBehaviour ? (
            <p className="mt-2 text-sm">
              <span className="font-medium">Expected behaviour: </span>
              {meta.expectedBehaviour}
            </p>
          ) : null}
        </Block>
      ) : null}

      <Block title="Examples">
        <div className="space-y-3">
          {meta.examples.map((ex, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-4">
              <p className="label-mono">Sample {i + 1} · input</p>
              <pre className="mt-1 whitespace-pre-wrap font-mono text-xs">{ex.input}</pre>
              <p className="label-mono mt-3">Sample {i + 1} · output</p>
              <pre className="mt-1 whitespace-pre-wrap font-mono text-xs">{ex.output}</pre>
              <p className="mt-3 text-sm text-muted-foreground">{ex.explanation}</p>
            </div>
          ))}
        </div>
      </Block>

      {meta.functionSignature ? (
        <Block title="Function signature">
          <div className="space-y-1 font-mono text-xs">
            {Object.entries(meta.functionSignature).map(([lang, sig]) => (
              <p key={lang}>
                <span className="text-primary">{lang}</span> — {sig}
              </p>
            ))}
          </div>
        </Block>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Block title="Programming language requirements">
          <p className="font-mono text-xs">{meta.allowedLanguages.join(" · ")}</p>
        </Block>
        <Block title="Allowed libraries">
          <ul className="space-y-1 font-mono text-xs">
            {meta.allowedLibraries.map((l) => (
              <li key={l}>• {l}</li>
            ))}
          </ul>
        </Block>
      </div>

      <Block title="Restrictions">
        <ul className="space-y-1 text-xs text-muted-foreground">
          {meta.restrictions.map((r) => (
            <li key={r}>• {r}</li>
          ))}
        </ul>
      </Block>
    </div>
  );
}
