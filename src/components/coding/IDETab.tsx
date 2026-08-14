import { useState } from "react";
import { Play, RotateCcw, Send, WifiOff, Wifi } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "./CodeEditor";
import { LanguageSelector } from "./LanguageSelector";
import { ConsolePanel } from "./ConsolePanel";
import { ExecutionStatus } from "./ExecutionStatus";
import { useCodeAutosave } from "./useCodeAutosave";
import { runCode, submitCode, type RunResult, type SubmitResult } from "@/lib/code-runner";
import type { CodingMeta, Submission } from "@/lib/exam-questions";

export function IDETab({
  meta,
  questionId,
  marks,
  sessionId,
  candidateId,
  code,
  language,
  onCode,
  onLanguage,
  onSubmission,
  onResult,
  result,
}: {
  meta: CodingMeta;
  questionId: string;
  marks: number;
  sessionId: string;
  candidateId: string;
  code: string;
  language: string;
  onCode: (next: string) => void;
  onLanguage: (next: string) => void;
  onSubmission: (s: Submission) => void;
  onResult: (r: RunResult | null) => void;
  result: RunResult | null;
}) {
  const [busy, setBusy] = useState<"run" | "submit" | null>(null);
  const [customInput, setCustomInput] = useState("");
  const { savedAt, version, online } = useCodeAutosave({
    sessionId,
    candidateId,
    questionId,
    language,
    code,
  });

  const handleRun = async () => {
    setBusy("run");
    onResult(null);
    const r = await runCode({
      code,
      language,
      customInput,
      cases: meta.testCases,
      timeLimitMs: meta.timeLimitMs,
    });
    onResult(r);
    setBusy(null);
    toast[r.compile.ok ? "success" : "error"](
      r.compile.ok ? "Run finished in the isolated sandbox" : "Compilation failed",
      { description: r.compile.ok ? `${r.timeMs} ms · ${r.memoryMb} MB · sandbox destroyed` : r.compile.message },
    );
  };

  const handleSubmit = async () => {
    setBusy("submit");
    onResult(null);
    const r: SubmitResult = await submitCode({
      code,
      language,
      cases: meta.testCases,
      marks,
      sessionId,
      candidateId,
      questionId,
    });
    onResult(r);
    onSubmission({
      id: r.submissionId,
      language,
      at: new Date().toLocaleString(),
      passed: r.passed,
      total: r.total,
      timeMs: r.timeMs,
      memoryMb: r.memoryMb,
      status: r.status,
    });
    setBusy(null);
    toast[r.status === "ACCEPTED" ? "success" : "warning"](`${r.submissionId} · ${r.status.replaceAll("_", " ")}`, {
      description: `Passed ${r.passed}/${r.total} tests · score ${r.score}/${marks}`,
    });
  };

  const handleReset = () => {
    onCode(meta.starterCode[language] ?? "");
    onResult(null);
    toast.info("Code reset to the starter template");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <LanguageSelector
          allowed={meta.allowedLanguages}
          value={language}
          onChange={(l) => {
            onLanguage(l);
            if (!code.trim() || code === (meta.starterCode[language] ?? "")) onCode(meta.starterCode[l] ?? "");
            toast.info(`Language set to ${l}`);
          }}
        />
        <span className="label-mono inline-flex items-center gap-1.5">
          {online ? <Wifi className="size-3" /> : <WifiOff className="size-3 text-warning" />}
          {online ? `autosaved v${version}${savedAt ? ` · ${savedAt}` : ""}` : "offline — saved locally, will sync"}
        </span>
      </div>

      <CodeEditor code={code} language={language} onChange={onCode} />

      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={handleRun} disabled={busy !== null}>
          <Play className="size-4" /> {busy === "run" ? "Running…" : "Run code"}
        </Button>
        <Button variant="default" className="bg-brand-pink hover:bg-brand-pink/90" onClick={handleSubmit} disabled={busy !== null}>
          <Send className="size-4" /> {busy === "submit" ? "Submitting…" : "Submit code"}
        </Button>
        <Button variant="secondary" onClick={handleReset} disabled={busy !== null}>
          <RotateCcw className="size-4" /> Reset code
        </Button>
        <span className="label-mono">Sandboxed container · no network · auto-destroyed after each run</span>
      </div>

      <ExecutionStatus busy={busy} result={result} limits={meta} />

      <ConsolePanel
        result={result}
        customInput={customInput}
        onCustomInput={setCustomInput}
        busy={busy !== null}
      />
    </div>
  );
}
