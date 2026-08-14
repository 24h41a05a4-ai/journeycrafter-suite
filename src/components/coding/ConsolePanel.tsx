import { Textarea } from "@/components/ui/textarea";
import type { RunResult } from "@/lib/code-runner";

export function ConsolePanel({
  result,
  customInput,
  onCustomInput,
  busy,
}: {
  result: RunResult | null;
  customInput: string;
  onCustomInput: (next: string) => void;
  busy: boolean;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="space-y-2">
        <p className="label-mono">Custom input</p>
        <Textarea
          rows={6}
          value={customInput}
          onChange={(e) => onCustomInput(e.target.value)}
          className="font-mono text-xs"
          placeholder={"2 7 11 15\n9"}
        />
      </div>
      <div className="space-y-2">
        <p className="label-mono">Output console</p>
        <div className="h-[148px] overflow-auto rounded-xl border border-border bg-[#0f172a] p-3 font-mono text-xs text-slate-200">
          {busy ? (
            <p className="text-brand-cyan">› executing in isolated sandbox…</p>
          ) : result ? (
            <>
              <p className={result.compile.ok ? "text-emerald-400" : "text-rose-400"}>
                › {result.compile.message} ({result.compile.ms} ms)
              </p>
              {result.stdout ? <pre className="mt-1 whitespace-pre-wrap">{result.stdout}</pre> : null}
              {result.stderr ? <pre className="mt-1 whitespace-pre-wrap text-rose-400">{result.stderr}</pre> : null}
              <p className="mt-2 text-slate-400">
                › exit status: {result.runtime.ok ? "0" : "1"} · {result.timeMs} ms · {result.memoryMb} MB
              </p>
            </>
          ) : (
            <p className="text-slate-500">› console idle. Run your code to see stdout, stderr and diagnostics.</p>
          )}
        </div>
      </div>
    </div>
  );
}
