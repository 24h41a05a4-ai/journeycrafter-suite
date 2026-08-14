import { Textarea } from "@/components/ui/textarea";
import { AnswerNote, type AnswerProps } from "./shared";

export function ShortAnswerQuestion({ value, onChange, readOnly }: AnswerProps<string>) {
  const text = value ?? "";
  return (
    <div className="space-y-2">
      <Textarea
        rows={4}
        value={text}
        readOnly={readOnly}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Answer in two or three sentences. Autosaved continuously."
      />
      <AnswerNote>
        {text.trim() ? text.trim().split(/\s+/).length : 0} words · hybrid grading (AI suggestion + examiner review)
      </AnswerNote>
    </div>
  );
}
