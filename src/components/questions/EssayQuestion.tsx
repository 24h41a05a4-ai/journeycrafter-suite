import { Bold, Italic, List, Quote } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { AnswerNote, type AnswerProps } from "./shared";

const TOOLS = [
  { icon: Bold, label: "Bold", wrap: "**" },
  { icon: Italic, label: "Italic", wrap: "_" },
  { icon: List, label: "Bullet", wrap: "" },
  { icon: Quote, label: "Quote", wrap: "" },
];

export function EssayQuestion({ value, onChange, readOnly }: AnswerProps<string>) {
  const text = value ?? "";

  const apply = (tool: (typeof TOOLS)[number]) => {
    if (readOnly) return;
    if (tool.wrap) onChange(`${text}${text.endsWith("\n") || !text ? "" : " "}${tool.wrap}text${tool.wrap}`);
    else onChange(`${text}${text && !text.endsWith("\n") ? "\n" : ""}${tool.label === "Bullet" ? "- " : "> "}`);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1 rounded-t-xl border border-border bg-surface px-2 py-1.5">
        {TOOLS.map((t) => (
          <button
            key={t.label}
            type="button"
            title={t.label}
            onClick={() => apply(t)}
            className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
          >
            <t.icon className="size-4" />
          </button>
        ))}
        <span className="label-mono ml-auto">Rich text answer editor</span>
      </div>
      <Textarea
        rows={14}
        value={text}
        readOnly={readOnly}
        onChange={(e) => onChange(e.target.value)}
        className="-mt-2 rounded-t-none"
        placeholder="Write your answer. Autosaved every 5 seconds."
      />
      <AnswerNote>
        {text.trim() ? text.trim().split(/\s+/).length : 0} words · manually graded against the published rubric
      </AnswerNote>
    </div>
  );
}
