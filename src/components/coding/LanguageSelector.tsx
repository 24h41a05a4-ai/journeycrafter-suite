import { LANGUAGE_CATALOG } from "@/lib/question-types";
import { cn } from "@/lib/utils";

export function LanguageSelector({
  allowed,
  value,
  onChange,
}: {
  allowed: string[];
  value: string;
  onChange: (next: string) => void;
}) {
  const langs = LANGUAGE_CATALOG.filter((l) => l.enabled && allowed.includes(l.name));
  const active = langs.find((l) => l.name === value);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="label-mono">Language</span>
      {langs.map((l) => (
        <button
          key={l.name}
          type="button"
          onClick={() => onChange(l.name)}
          className={cn(
            "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors",
            value === l.name
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-muted-foreground hover:border-primary/50",
          )}
        >
          {l.name}
        </button>
      ))}
      {active ? <span className="label-mono">{active.version}</span> : null}
    </div>
  );
}
