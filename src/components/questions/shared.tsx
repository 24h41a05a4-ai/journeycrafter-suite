import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AnswerProps<T = unknown> = {
  value: T;
  onChange: (next: T) => void;
  readOnly?: boolean | undefined;
};

export function OptionRow({
  index,
  label,
  selected,
  multi,
  onClick,
  disabled,
}: {
  index: number;
  label: string;
  selected: boolean;
  multi?: boolean | undefined;
  onClick: () => void;
  disabled?: boolean | undefined;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
        selected
          ? "border-primary bg-accent text-accent-foreground"
          : "border-border bg-card hover:border-primary/50 hover:bg-accent/40",
        disabled && "cursor-not-allowed opacity-60",
      )}
    >
      <span
        className={cn(
          "grid size-6 shrink-0 place-items-center border font-mono text-xs",
          multi ? "rounded-md" : "rounded-full",
          selected ? "border-primary bg-primary text-primary-foreground" : "border-input text-muted-foreground",
        )}
      >
        {String.fromCharCode(65 + index)}
      </span>
      <span className="text-foreground">{label}</span>
    </button>
  );
}

export function AnswerNote({ children }: { children: ReactNode }) {
  return <p className="label-mono">{children}</p>;
}

export function Passage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <p className="label-mono mb-2">{title}</p>
      <div className="text-sm leading-relaxed text-foreground">{children}</div>
    </div>
  );
}
