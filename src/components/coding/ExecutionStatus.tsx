import { CircleCheck, CircleX, Loader2, Cpu, Timer } from "lucide-react";
import type { RunResult } from "@/lib/code-runner";
import { cn } from "@/lib/utils";

export function ExecutionStatus({
  busy,
  result,
  limits,
}: {
  busy: "run" | "submit" | null;
  result: RunResult | null;
  limits: { timeLimitMs: number; memoryLimitMb: number };
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <Chip
        tone={busy ? "busy" : result ? (result.compile.ok ? "ok" : "bad") : "idle"}
        icon={busy ? Loader2 : result?.compile.ok ? CircleCheck : CircleX}
        spin={!!busy}
      >
        Compilation: {busy ? "running" : result ? (result.compile.ok ? "success" : "error") : "not run"}
      </Chip>
      <Chip
        tone={busy ? "busy" : result ? (result.runtime.ok ? "ok" : "bad") : "idle"}
        icon={busy ? Loader2 : result?.runtime.ok ? CircleCheck : CircleX}
        spin={!!busy}
      >
        Runtime: {busy ? "executing" : result ? result.runtime.message : "not run"}
      </Chip>
      <Chip tone="idle" icon={Timer}>
        {result ? `${result.timeMs} ms` : "— ms"} / {limits.timeLimitMs} ms
      </Chip>
      <Chip tone="idle" icon={Cpu}>
        {result ? `${result.memoryMb} MB` : "— MB"} / {limits.memoryLimitMb} MB
      </Chip>
    </div>
  );
}

function Chip({
  children,
  tone,
  icon: Icon,
  spin,
}: {
  children: React.ReactNode;
  tone: "idle" | "busy" | "ok" | "bad";
  icon: typeof Timer;
  spin?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em]",
        tone === "ok" && "border-success/40 bg-success/10 text-success",
        tone === "bad" && "border-destructive/40 bg-destructive/10 text-destructive",
        tone === "busy" && "border-primary/40 bg-accent text-primary",
        tone === "idle" && "border-border bg-surface text-muted-foreground",
      )}
    >
      <Icon className={cn("size-3", spin && "animate-spin")} />
      {children}
    </span>
  );
}
